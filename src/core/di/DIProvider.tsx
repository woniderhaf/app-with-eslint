import { Container } from 'inversify';
import { DIContext } from './DIContext';

export interface ProviderProps {
  container: Container;
  children?: React.ReactNode;
}

const DIProvider: React.FC<ProviderProps> = ({ container, children }) => {
    return <DIContext.Provider value={container}>{children}</DIContext.Provider>;
};

export default DIProvider;
