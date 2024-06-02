import type { LeToken20, VBnb } from 'libs/contracts';

export interface GetLeTokenInterestRateModelInput {
  leTokenContract: LeToken20 | VBnb;
}

export type GetLeTokenInterestRateModelOutput = {
  contractAddress: string;
};

const getVTokenInterestRateModel = async ({
  leTokenContract,
}: GetLeTokenInterestRateModelInput): Promise<GetLeTokenInterestRateModelOutput> => {
  const contractAddress = await leTokenContract.interestRateModel();

  return {
    contractAddress,
  };
};

export default getVTokenInterestRateModel;
