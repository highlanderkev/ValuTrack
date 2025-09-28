export type PurchasePack = {
  id: string;
  amount: number;
  price: number;
  unitCost: number;
  dateAdded: string;
};

export type Currency = {
  id: string;
  name: string;
  packs: PurchasePack[];
  minThreshold?: number;
  maxThreshold?: number;
  timeIntervalDays?: number;
  analysis?: {
    result: string;
    timestamp: string;
  };
};

export type Game = {
  id: string;
  title: string;
  currencies: Currency[];
};
