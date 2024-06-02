import type { Environment } from 'types';

export const API_ENDPOINT_URLS: Record<Environment, string> = {
  mainnet: 'https://api.kredly.io',
  preview: 'https://api-preview.kredly.io',
  testnet: 'https://testnetapi.kredly.io',
  storybook: 'https://testnetapi.kredly.io',
  ci: 'https://testnetapi.kredly.io',
};
