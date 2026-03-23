import { repositoryIOC } from './ioc';
import { Container } from 'inversify';

export const getAppDIC = (): Container => {
  const container = new Container();

  repositoryIOC(container);

  return container;
};

