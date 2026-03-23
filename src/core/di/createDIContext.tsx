import React, { useContext } from 'react';

interface ProviderProps<T> {
  container: T;
  children?: React.ReactNode;
}

export  const createDIContext = <T,>() => {
    const DIContext = React.createContext<T | null>(null)

    const useDIContainer = (): T => {
        const container = useContext(DIContext);

        if (container === null) {
            throw new Error('useDIContainer must be used within DIProvider');
        }

        return container;
    };

    const DIProvider = ({ container, children }: ProviderProps<T>) => {
        return <DIContext.Provider value={container}>{children}</DIContext.Provider>;
    };

    return {
        DIProvider,
        useDIContainer,
    };

}
