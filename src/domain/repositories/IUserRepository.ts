
export interface IUserRepository {
  getProfile(): string;
}

export const IUserRepository: Identifier<IUserRepository>  = Symbol.for("IUserRepository")
