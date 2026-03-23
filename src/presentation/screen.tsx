import { Text, View } from 'react-native';
import { IUserRepository } from '@domain/repositories';
import { useDIContainer } from '@presentation/di';

const Screen = () => {
  const di = useDIContainer();
  const { getProfile } = di.get(IUserRepository);

  return (
    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
      <Text>{getProfile()}</Text>
    </View>
  );
};

export default  Screen
