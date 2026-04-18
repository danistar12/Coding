from ucimlrepo import fetch_ucirepo

def main():
    adult = fetch_ucirepo(id=2)
    X = adult.data.features
    y = adult.data.targets
    print('Features shape:', X.shape)
    print('Targets shape:', y.shape)
    print('\nMetadata:')
    print(adult.metadata)
    print('\nVariables:')
    print(adult.variables)

if __name__ == '__main__':
    main()
