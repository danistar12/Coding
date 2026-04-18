# ⚡ QuakeAid - Earthquake Aftermath AI-Coordinated Response

## Project Overview

QuakeAid is a **privacy-preserving, human-in-the-loop AI platform** designed to support earthquake response coordination. The system combines real-time data ingestion, AI processing, and mandatory human validation to deliver actionable situational awareness, triage prioritization, and logistics coordination for city-scale emergency response.

This is a **complete, working prototype** built for an AI class assignment demonstrating human-centered AI design with emphasis on explainability, shared control, resilience, and fairness.

---

## 🚀 Getting Started

1. **Open `home.html` in your browser** — This is the main navigation hub
2. Explore the four main components:
   - **Operator Dashboard** (`index.html`) — Interactive command center
   - **Field Responder App** (`field.html`) — Mobile field interface
   - **System Architecture** (`diagram.html`) — 4-layer system design visual
   - **PRRR Project Brief** (`brief.html`) — One-page assignment writeup

All files are self-contained. No build tools, no external dependencies, no server needed.

---

## 📁 File Structure

```
Crisis Response/
├── home.html              ← START HERE - Navigation hub
├── index.html             - Operator Dashboard (main interface)
├── field.html             - Field Responder mobile app
├── diagram.html           - System Architecture visual
├── brief.html             - PRRR one-page brief (print-ready)
├── styles.css             - Emergency/tactical design system
├── data.js                - Synthetic earthquake scenario data
├── dashboard.js           - Dashboard interactive logic
├── field.js               - Field app interactive logic
└── README.md              - This file
```

---

## 🎯 Key Features

### Operator Dashboard (index.html)
- **Interactive SVG Map**: 6 damage zones (A–F) showing severity levels
- **Live Alert Feed**: Real-time incidents from multiple data sources
- **AI Recommendations**: 5 prioritized actions with:
  - Confidence scores (visual bar + percentage)
  - Data sources used
  - Plain-language rationale
  - Risk assessment
  - Expected impact
- **Human-in-the-Loop Controls**: APPROVE / REJECT buttons on every recommendation
- **Audit Trail**: Full decision log tracking all human approvals/rejections
- **Role Selection**: Toggle between Incident Commander, Operations, Medical, Logistics views
- **Resource Tracker**: Real-time availability of rescue teams, medical units, helicopters, supplies

### Field Responder App (field.html)
- **Task Checklist**: Prioritized field assignments (search areas, structural checks, medical assist)
- **Quick Report Form**: Area, hazard type, casualty count, notes
- **Resource Requests**: One-click requests for equipment, medical supplies, food/water
- **Offline Mode**: Tasks and reports cache locally, auto-sync when connectivity restores
- **Status Indicator**: Online/offline mode badge + sync status

### System Architecture (diagram.html)
- **4-Layer Design Visualization**:
  1. Data Ingestion (911 calls, drone video, satellite, sensors, weather, hospitals, social media)
  2. AI Processing (computer vision, NLP, geospatial, anomaly detection, routing)
  3. Decision Support & HITL (validation gates, confidence thresholds, human roles)
  4. User Interfaces (operator dashboard, field app, analytics)
- **Ethical Safeguards** highlighted throughout
- **Scrollable**, print-friendly design

### PRRR One-Page Brief (brief.html)
Structured around the assignment's PRRR model:
- **Personal**: Why earthquake scenario matters (survivor rescue urgency, moral responsibility)
- **Relatable**: Stakeholder perspectives (survivors, responders, leadership, communities, governance)
- **Relative to Course Objectives**: How explainability, shared control, resilience, fairness are applied
- **Real-World Application**: What's feasible today, near-term advances, future needs, success metrics
- Print-ready (Ctrl+P or Cmd+P to save as PDF)

---

## 🧪 Synthetic Scenario Data

The system runs on realistic simulated data:

| Metric | Count |
|--------|-------|
| **Damage Zones** | 6 (A–F, critical to low severity) |
| **Active Incidents** | 8 (rubble, gas leaks, medical emergencies, missing persons) |
| **AI Recommendations** | 5 (prioritized by damage + casualty estimates) |
| **Available Resources** | 8 (rescue teams, medical units, helicopters, supplies) |
| **Estimated Casualties** | ~1,035 across all zones |
| **Affected Population** | 103,000+ needing support |
| **Zone Coverage** | Downtown commercial, residential, industrial, medical, suburban, university |

All data is generated in `data.js` and consumed by `dashboard.js` and `field.js` to populate the interfaces.

---

## 🛠️ How It Works

### Dashboard Interactions

1. **View Zone Details**: Click on any colored zone on the SVG map
   - Damage %, casualty estimates, infrastructure damage, accessibility score
   - Data sources detected, active incidents in that zone

2. **Review AI Recommendations**: Scroll through recommendation cards on the right
   - Each shows confidence score, data sources, rationale, risks, impact
   - Click **APPROVE** to log the decision with your role
   - Click **REJECT** to log rejection + optional explanation

3. **Check Audit Trail**: Bottom right shows all decisions made
   - Timestamp, approval/rejection status, responder role, any notes

### Field App Interactions

1. **Select Responder**: Choose from available responders
2. **Mark Tasks Complete**: Check off subtasks as you complete them
3. **Submit Quick Report**: Fill form with area, hazard type, casualty count, notes
4. **Request Resources**: Click button to request specific resource type
5. **Offline Mode**: All data cached locally, syncs when connectivity returns

---

## 🔐 Privacy & Safety Features

- ✅ **Data Minimization**: Only collects essential information
- ✅ **Anonymization**: Identifies patterns, not individuals
- ✅ **Access Controls**: Role-based (IC, Ops, Medical, Logistics)
- ✅ **Explainability**: Every decision shows rationale + confidence
- ✅ **Human Approval Gates**: Critical actions require human sign-off
- ✅ **Audit Logging**: Full decision trail for accountability
- ✅ **Offline Resilience**: Works without internet, degrades gracefully
- ✅ **Bias Monitoring**: Noted in governance officer responsibilities

---

## 📊 Evaluation Metrics

The system is designed to be measured on:

- **Operational**: Time to first critical zone detection, time to resource deployment, search coverage rate
- **Accuracy**: Damage detection/estimation accuracy, casualty estimate precision
- **Usability**: Responder satisfaction, cognitive load, interface responsiveness
- **Privacy & Fairness**: Access control audits, bias detection, privacy violation counts
- **Reliability**: System uptime, offline performance, failover success

---

## 🎓 Assignment Requirements Met

### Step 1: Choose Crisis Scenario ✅
- Earthquake aftermath in a major city

### Step 2: Design Visual Prototype ✅
- **diagram.html** shows 4-layer system architecture with:
  - AI capabilities labeled
  - Data inputs shown
  - Human-in-the-loop roles identified
  - Ethical safeguards highlighted
  - Interface sketches included

### Step 3: PRRR One-Page Brief ✅
- **brief.html** contains all 4 components:
  - **Personal**: Survivor rescue urgency, moral weight of decisions
  - **Relatable**: All stakeholder perspectives covered
  - **Relative to Course**: Explainability, shared control, resilience, fairness applied throughout
  - **Real-World**: Feasibility tiers, success metrics, future advances needed

### Bonus: Working Prototype ✅
- **Fully functional** dashboard, field app, interactive maps, human-in-the-loop controls
- **No external dependencies** — pure HTML/CSS/JS
- **Ready to demonstrate** in class

---

## 🌐 Navigation

From anywhere in the system, use footer links to move around:

```
home.html (Hub)
    ↓
    ├→ index.html (Dashboard)
    ├→ field.html (Field App)
    ├→ diagram.html (Architecture)
    └→ brief.html (Project Brief)
```

All pages link back to `home.html` so you can always return to the hub.

---

## 🖥️ Technical Details

- **Language**: HTML5, CSS3, Vanilla JavaScript (ES6)
- **Framework**: None (fully custom)
- **Build Tools**: None required
- **Dependencies**: Zero external libraries
- **Browser Support**: All modern browsers (Chrome, Firefox, Safari, Edge)
- **Responsive**: Adapts to mobile (field app) and desktop (dashboard)
- **Accessibility**: ARIA labels, keyboard navigation, high contrast

---

## 📚 Design Principles

The prototype demonstrates:

1. **Explainability**: Every AI output shows "why" through confidence scores, data sources, and rationale
2. **Shared Control**: Humans make final decisions; AI augments but doesn't replace judgment
3. **Resilience**: System degrades gracefully; offline mode, manual fallback always available
4. **Fairness**: Bias monitoring, accessibility support, equity considerations built in
5. **Transparency**: Audit trails, decision logs, clear accountability

---

## 🚀 Next Steps for Deployment

To take this from prototype to real deployment:

1. **Backend Integration**: Connect to real 911 systems, weather APIs, hospital databases
2. **Real-Time Data**: Integrate live drone feeds, satellite imagery, sensor networks
3. **ML Model Training**: Train CV/NLP models on real earthquake data
4. **Incident Command Integration**: Align with NIMS/ICS standards
5. **User Testing**: Drills with actual responders to refine interfaces
6. **Monitoring & Auditing**: Continuous fairness/bias checks, incident review

---

## 📝 Notes

- **No API server required** — All data is generated client-side from `data.js`
- **Fully offline** — Works without internet (except field app connectivity simulation)
- **Print-friendly** — Brief and architecture diagram are designed to print well
- **Mobile-capable** — Field app is responsive; works on phones

---

## 🎯 Quick Start

```
1. Open home.html in any web browser
2. Explore each section using the navigation cards
3. Try clicking zones on the dashboard map
4. Approve/reject AI recommendations to test HITL
5. Read the brief to understand the PRRR framework
6. Print the brief for your assignment submission
```

---

**QuakeAid v1.0** | Privacy-Preserving AI for Emergency Response | AI Class Project
