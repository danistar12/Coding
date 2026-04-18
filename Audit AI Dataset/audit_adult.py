#!/usr/bin/env python3
"""
Audit script for UCI Adult Income dataset.
Produces representation metrics, disparate impact, per-group FPR/TPR by training a simple model,
and saves charts to outputs/.
"""
import os
import warnings
warnings.filterwarnings("ignore")

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.datasets import fetch_openml
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix


def fetch_adult():
    try:
        adult = fetch_openml(name='adult', version=2, as_frame=True)
        df = adult.frame
    except Exception:
        # fallback: load from UCI URL
        url = 'https://archive.ics.uci.edu/ml/machine-learning-databases/adult/adult.data'
        cols = [
            'age','workclass','fnlwgt','education','education-num','marital-status',
            'occupation','relationship','race','sex','capital-gain','capital-loss',
            'hours-per-week','native-country','class']
        df = pd.read_csv(url, names=cols, na_values=' ?')
    return df


def clean(df):
    df = df.copy()
    # strip spaces
    for c in df.select_dtypes(include=['object']).columns:
        df[c] = df[c].str.strip()
    # drop rows with missing values
    df = df.replace('?', pd.NA).dropna()
    # unify target
    df = df[df['class'].notna()]
    df['target'] = (df['class'].isin(['>50K', '>50K.'])).astype(int)
    return df


def representation_and_selection(df, attr, positive_col='target'):
    grp = df.groupby(attr).agg(count=('target', 'size'), positives=(positive_col, 'sum'))
    grp['pct'] = 100 * grp['count'] / grp['count'].sum()
    grp['selection_rate'] = grp['positives'] / grp['count']
    return grp.sort_values('count', ascending=False)


def compute_disparate_impact(selection_rates, reference_group):
    ref = selection_rates.loc[reference_group]
    return selection_rates / ref


def train_model_and_group_errors(df, protected_attr, random_state=42):
    # Exclude protected attributes from features (common practice)
    X = df.drop(columns=['class', 'target', protected_attr])
    # One-hot encode categoricals
    X = pd.get_dummies(X, drop_first=True)
    y = df['target']

    X_train, X_test, y_train, y_test, df_train, df_test = train_test_split(
        X, y, df[[protected_attr]], test_size=0.3, random_state=random_state, stratify=y)

    model = LogisticRegression(max_iter=1000)
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)

    results = []
    for grp in df_test[protected_attr].unique():
        mask = df_test[protected_attr] == grp
        if mask.sum() == 0:
            continue
        tn, fp, fn, tp = confusion_matrix(y_test[mask], y_pred[mask], labels=[0,1]).ravel()
        fpr = fp / (fp + tn) if (fp + tn) > 0 else np.nan
        tpr = tp / (tp + fn) if (tp + fn) > 0 else np.nan
        results.append({'group': grp, 'count': int(mask.sum()), 'FPR': fpr, 'TPR': tpr})
    return pd.DataFrame(results).set_index('group')


def ensure_outdir(path='outputs'):
    os.makedirs(path, exist_ok=True)
    return path


def main():
    out = ensure_outdir()
    print('Loading dataset...')
    df = fetch_adult()
    df = clean(df)

    sns.set_theme(style='whitegrid', font_scale=1.05)
    palette = sns.color_palette('Set2')

    # Protected attributes to audit
    protected_attrs = ['sex', 'race']

    metrics = {}
    for attr in protected_attrs:
        grp = representation_and_selection(df, attr)
        # pick reference as the largest group
        ref_group = grp['count'].idxmax()
        grp['DI'] = compute_disparate_impact(grp['selection_rate'], ref_group)
        metrics[attr] = grp
        grp.to_csv(os.path.join(out, f'metrics_{attr}.csv'))

    # Train model excluding protected attributes and compute per-group errors
    for attr in protected_attrs:
        print(f'Training model and computing errors for protected attr: {attr}')
        errors = train_model_and_group_errors(df, protected_attr=attr)
        errors.to_csv(os.path.join(out, f'errors_{attr}.csv'))
        metrics[f'errors_{attr}'] = errors

    # Plot 1: Distribution by protected attributes (annotated horizontal bars)
    fig, axes = plt.subplots(1, len(protected_attrs), figsize=(6*len(protected_attrs), 5))
    if len(protected_attrs) == 1:
        axes = [axes]
    for ax, attr in zip(axes, protected_attrs):
        counts = df[attr].value_counts()
        pct = 100 * counts / counts.sum()
        sns.barplot(x=pct.values, y=pct.index, palette=palette, ax=ax)
        ax.set_xlabel('Percentage of dataset (%)')
        ax.set_ylabel(attr)
        ax.set_title(f'Distribution by {attr}')
        for i, v in enumerate(pct.values):
            ax.text(v + 0.5, i, f"{v:.1f}%  ({int(counts.iloc[i])})", va='center')
    plt.tight_layout()
    fig.savefig(os.path.join(out, 'distribution_protected.png'), dpi=200)

    # Plot 2: Selection rates and DI per group (for sex and race separately)
    for attr in protected_attrs:
        grp = metrics[attr]
        plot_df = grp.reset_index().copy()
        plot_df['selection_pct'] = 100 * plot_df['selection_rate']
        fig, ax1 = plt.subplots(figsize=(8,5))
        sns.barplot(x='selection_pct', y=attr, data=plot_df, palette=palette, ax=ax1, order=plot_df[attr])
        ax1.set_xlabel('Selection rate (%)')
        ax1.set_title(f'Selection rates by {attr} (DI relative to largest group)')
        # annotate DI and sample size, color DI label by risk
        for i, row in plot_df.iterrows():
            di = row['DI']
            if di < 0.8:
                color = 'red'
            elif di < 0.95:
                color = 'orange'
            else:
                color = 'green'
            ax1.text(row['selection_pct'] + 0.6, i, f"DI={di:.2f}", va='center', color=color)
            ax1.text(row['selection_pct'] + 8, i, f"n={int(row['count'])}", va='center', color='gray')
        plt.xlim(0, max(plot_df['selection_pct']) + 15)
        plt.tight_layout()
        fig.savefig(os.path.join(out, f'selection_rates_{attr}.png'), dpi=200)

    # Plot 3: Error rates (FPR & TPR) per group
    for attr in protected_attrs:
        errors = metrics[f'errors_{attr}']
        if errors.empty:
            continue
        errors_plot = errors[['FPR','TPR']].fillna(0) * 100
        fig, ax = plt.subplots(figsize=(8,5))
        errors_plot.plot(kind='bar', ax=ax, color=['#d95f02','#1b9e77'])
        ax.set_ylabel('Rate (%)')
        ax.set_title(f'Error rates by {attr} (FPR & TPR)')
        for p in ax.patches:
            ax.annotate(f"{p.get_height():.1f}%", (p.get_x() + p.get_width()/2., p.get_height()),
                        ha='center', va='bottom', fontsize=9)
        plt.tight_layout()
        fig.savefig(os.path.join(out, f'error_rates_{attr}.png'), dpi=200)

    # Save a summary metrics table
    summary_rows = []
    for attr in protected_attrs:
        grp = metrics[attr]
        for g in grp.index:
            summary_rows.append({
                'protected_attribute': attr,
                'group': g,
                'count': int(grp.loc[g,'count']),
                'pct': float(grp.loc[g,'pct']),
                'selection_rate': float(grp.loc[g,'selection_rate']),
                'DI': float(grp.loc[g,'DI'])
            })
    summary = pd.DataFrame(summary_rows)
    summary.to_csv(os.path.join(out, 'summary_metrics.csv'), index=False)
    # also save an HTML summary with basic styling for quick viewing
    try:
        html = summary.to_html(index=False, classes=['table','table-striped'])
        with open(os.path.join(out, 'summary_metrics.html'), 'w', encoding='utf-8') as f:
            f.write('<html><head><meta charset="utf-8"><title>Summary Metrics</title>')
            f.write('<style>body{font-family:Arial,Helvetica,sans-serif;padding:20px;} .table{border-collapse:collapse;} .table td, .table th{padding:6px;border:1px solid #ddd;}</style>')
            f.write('</head><body>')
            f.write('<h2>Summary Metrics</h2>')
            f.write(html)
            f.write('</body></html>')
    except Exception:
        pass

    print('Audit complete. Outputs written to', out)


if __name__ == '__main__':
    main()
