import { useContext } from 'react';
import { DIContext } from './DIContext.ts';
import { Container } from 'inversify';

export const useDIContainer = (): Container => {
  const container = useContext(DIContext);

  if (!container) {
    throw new Error('useDIContainer must be used within DIProvider');
  }

  return container;
};
