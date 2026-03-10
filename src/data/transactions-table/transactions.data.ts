import type { TransactionFormValues } from "../../types/transaction/transactionForm.type";

const transactions: TransactionFormValues[] = [
  {
    amount: 1200,
    category: "Salary",
    description: "Monthly salary payment",
    type: "income",
  },
  {
    amount: 85,
    category: "Groceries",
    description: "Supermarket shopping",
    type: "expense",
  },
  {
    amount: 50,
    category: "Transportation",
    description: "Fuel for the week",
    type: "expense",
  },
  {
    amount: 300,
    category: "Freelance",
    description: "Website design project",
    type: "income",
  },
  {
    amount: 40,
    category: "Entertainment",
    description: "Cinema tickets",
    type: "expense",
  },
];

export default transactions;
