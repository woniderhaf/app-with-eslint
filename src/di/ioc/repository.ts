import { Container } from 'inversify';
import { IUserRepository } from '@domain/repositories';
import { UserRepositoryImpl } from '@data/repositories';

export const includeRepositoryInDiContainer = (container: Container) => {
  container.bind<IUserRepository>(IUserRepository.$).to(UserRepositoryImpl);
};

