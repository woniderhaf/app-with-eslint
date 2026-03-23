import { Root } from '@presentation';
import { DIProvider } from '@core/di';
import { getAppDIC } from './src/di';

const container = getAppDIC();

function App() {
  return (
    <DIProvider container={container}>
      <Root />
    </DIProvider>
  );
}


export default App;
