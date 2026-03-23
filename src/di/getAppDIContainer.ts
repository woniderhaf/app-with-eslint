import { includeRepositoryInDiContainer } from './ioc';
import { Container } from 'inversify';

export const getAppDIContainer = (): Container => {
  const container = new Container();

  includeRepositoryInDiContainer(container);

  return container;
};

