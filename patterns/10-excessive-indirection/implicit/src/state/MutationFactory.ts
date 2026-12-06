import { BonusWinMutation, type Mutation } from './Mutation';

type MutationCreator = (amount: number) => Mutation;

const creators: Record<string, MutationCreator> = {
  bonusWin: (amount) => new BonusWinMutation(amount),
  pickWin: (amount) => new BonusWinMutation(amount),
};

export const MutationFactory = {
  create(kind: string, amount: number): Mutation {
    const creator = creators[kind];
    if (!creator) throw new Error(`Unknown mutation: ${kind}`);
    return creator(amount);
  },
};
