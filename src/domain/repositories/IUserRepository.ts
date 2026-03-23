import { ServiceIdentifier } from 'inversify';

export interface IUserRepository {
  getProfile(): string;
}

export namespace IUserRepository  {
    export const $: ServiceIdentifier<IUserRepository> = Symbol("IUserRepository")
}

