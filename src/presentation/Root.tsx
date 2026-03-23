import { DIProvider } from './di.ts';
import { getAppDIC } from '@di';
import Screen from './screen.tsx';

const container = getAppDIC();
const Root = () => {
  // const di = useDIContainer();
  // const { getProfile } = di.get(IUserRepository);
  return (
    <DIProvider container={container}>
      <Screen/>
    </DIProvider>
  );
};

export default Root;
