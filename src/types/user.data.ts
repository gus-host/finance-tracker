type Transaction = {
  amount: number;
  category: string;
  description: string;
  type: "income" | "expense";
};

type Category = {
  name: string;
  type: string;
  budget: number | null;
};

type MonthData = {
  transactions?: Transaction[];
  categories: Category[];
};

type YearData = {
  [month: string]: MonthData;
};

export type UserData = {
  [year: string]: YearData;
};
