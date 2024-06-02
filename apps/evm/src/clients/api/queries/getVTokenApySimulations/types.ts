import type { JumpRateModel, JumpRateModelV2 } from 'libs/contracts';
import type { Asset } from 'types';

export interface GetLeTokenInterestRatesInput {
  interestRateModelContract: JumpRateModel | JumpRateModelV2;
  isIsolatedPoolMarket: boolean;
  asset: Asset;
  blocksPerDay: number;
}

export interface LeTokenApySnapshot {
  utilizationRatePercentage: number;
  borrowApyPercentage: number;
  supplyApyPercentage: number;
}

export type GetLeTokenApySimulationsOutput = {
  apySimulations: LeTokenApySnapshot[];
  currentUtilizationRatePercentage: number;
};
