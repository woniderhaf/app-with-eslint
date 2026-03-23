import { IUserRepository } from '@domain/repositories';

export default class UserRepositoryImpl implements IUserRepository {
  getProfile(): string {
    return 'get profile func';
  }
}
