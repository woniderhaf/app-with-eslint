import { Text, View } from 'react-native';
import { useDIContainer } from '@core/di';
import { IUserRepository } from '../domain/repositories';

const Root = () => {
  const di = useDIContainer();
  const { getProfile } = di.get(IUserRepository.$);
  return (
    <View>
      <Text>Hello world</Text>
      <Text>{getProfile()}</Text>
    </View>
  );
};

export default Root;
