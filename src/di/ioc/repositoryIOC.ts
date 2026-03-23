import { Container } from 'inversify';
import { IUserRepository } from '@domain/repositories';
import { UserRepositoryImpl } from '@data/repositories';

export const repositoryIOC = (container: Container) => {
  container.bind<IUserRepository>(IUserRepository).to(UserRepositoryImpl);
};

