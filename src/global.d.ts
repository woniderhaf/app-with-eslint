import { ServiceIdentifier } from 'inversify';

declare global {
  type Identifier<T = unknown> = ServiceIdentifier<T>;
}
