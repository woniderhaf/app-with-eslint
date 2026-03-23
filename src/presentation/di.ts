import { createDIContext } from '@core/di';
import { Container } from 'inversify';

const { useDIContainer, DIProvider } = createDIContext<Container>();

export { DIProvider, useDIContainer }
