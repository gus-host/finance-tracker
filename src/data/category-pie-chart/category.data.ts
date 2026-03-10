import type { CategoryChart } from "../../types/categoryChart.type";
const financeData: CategoryChart[] = [
  // Expenses
  {
    category: "Groceries",
    color: "#FF6B6B",
    percent: 35,
  },
  {
    category: "Rent",
    color: "#4D96FF",
    percent: 20,
  },
  {
    category: "Transportation",
    color: "#FFD93D",
    percent: 15,
  },

  // Income
  {
    category: "Salary",
    color: "#6BCB77",
    percent: 50,
  },
  {
    category: "Freelance",
    color: "#845EC2",
    percent: 30,
  },
  {
    category: "Investments",
    color: "#00C9A7",
    percent: 20,
  },
];

export default financeData;
