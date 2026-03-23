import { Root } from '@presentation';
import { DIProvider } from '@core/di';
import { getAppDIContainer } from './src/di';

const container = getAppDIContainer();

function App() {
  return (
    <DIProvider container={container}>
      <Root />
    </DIProvider>
  );
}


export default App;
