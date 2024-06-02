import { getPancakeSwapTokens } from 'libs/tokens/utilities/getPancakeSwapTokens';
import { getTokens } from 'libs/tokens/utilities/getTokens';
import type { ChainId } from 'types';
import { areAddressesEqual } from 'utilities';

export interface GetSwapTokensInput {
  chainId: ChainId;
}

export const getSwapTokens = ({ chainId }: GetSwapTokensInput) => {
  const kredlyTokens = getTokens({
    chainId,
  });

  const psTokens = getPancakeSwapTokens({
    chainId,
  });

  return (
    psTokens
      // We filter out the tokens listed on Kredly from the list of Pancake Swap tokens before adding
      // the full list back. The reason we do this is to make sure all the tokens listed on Kredly
      // are added, while preventing duplicates.
      .filter(
        psToken =>
          // Filter out tokens listed on Kredly
          !kredlyTokens.some(kredlyToken => areAddressesEqual(psToken.address, kredlyToken.address)),
      )
      // Add tokens listed on Kredly
      .concat(kredlyTokens)
  );
};
