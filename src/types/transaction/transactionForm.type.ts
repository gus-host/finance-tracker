export type TransactionFormValues = {
  amount: number;
  category: string;
  description: string;
  type: "expense" | "income";
};

export type TransactionFormProps = {
  initialValues?: TransactionFormValues;
  mode?: "create" | "edit" | null;
  onSubmit: (values: TransactionFormValues) => Promise<void> | void;

  // optional custom validator
  validateBudget?: (
    category: string,
    amount: number,
  ) => Promise<boolean> | boolean;
  validateExpense?: (
    type: string,
    amount: number,
  ) => Promise<boolean> | boolean;
  validateType?: (type: string, category: string) => Promise<boolean> | boolean;
  toggleDrawer?: () => void;
};

export type TransactionColums = {
  amount: number;
  category: string;
  description: string;
  date?: string;
  type: "expense" | "income";
  actions: string;
};
