import type {
  LegacyPoolComptroller,
  Prime,
  ResilientOracle,
  VaiController,
  KredlyLens,
} from 'libs/contracts';
import type { Pool, Token } from 'types';

export interface GetLegacyPoolInput {
  blocksPerDay: number;
  name: string;
  description: string;
  krai: Token;
  vai: Token;
  tokens: Token[];
  legacyPoolComptrollerContract: LegacyPoolComptroller;
  kredlyLensContract: KredlyLens;
  resilientOracleContract: ResilientOracle;
  vaiControllerContract: VaiController;
  primeContract?: Prime;
  accountAddress?: string;
}

export interface GetLegacyPoolOutput {
  pool: Pool;
}
