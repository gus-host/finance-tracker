export const categories = ["Groceries", "Rent", "Utilities"] as const;

export type Category = (typeof categories)[number];

export type BudgetValues = Record<string, number | string>;

export type CategoryProps = {
  netIncome: number;
  initialValues?: BudgetValues;
  mode?: "create" | "edit";
  onSubmit: (values: BudgetValues) => void | Promise<void>;
  toggleDrawer: () => void;
  categories: string[];
};
