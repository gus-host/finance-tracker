import type { UserData } from "../types/user.data";

const user: UserData = {
  "2026": {
    January: {
      transactions: [
        {
          amount: 2500,
          category: "Salary",
          description: "January monthly salary",
          type: "income",
        },
        {
          amount: 400,
          category: "Freelance",
          description: "Landing page project",
          type: "income",
        },
        {
          amount: 120,
          category: "Investments",
          description: "Stock dividend payout",
          type: "income",
        },
        {
          amount: 900,
          category: "Rent",
          description: "Monthly apartment rent",
          type: "expense",
        },
        {
          amount: 210,
          category: "Groceries",
          description: "Weekly grocery shopping",
          type: "expense",
        },
        {
          amount: 95,
          category: "Transportation",
          description: "Fuel and ride-hailing",
          type: "expense",
        },
      ],

      categories: [
        { name: "Salary", type: "income", budget: 3000 },
        { name: "Freelance", type: "income", budget: 1000 },
        { name: "Investments", type: "income", budget: 500 },

        { name: "Rent", type: "expense", budget: 900 },
        { name: "Groceries", type: "expense", budget: 350 },
        { name: "Transportation", type: "expense", budget: 200 },
      ],
    },

    February: {
      transactions: [
        {
          amount: 2500,
          category: "Salary",
          description: "February monthly salary",
          type: "income",
        },
        {
          amount: 350,
          category: "Freelance",
          description: "Bug fixes for ecommerce site",
          type: "income",
        },
        {
          amount: 150,
          category: "Investments",
          description: "ETF dividend",
          type: "income",
        },
        {
          amount: 900,
          category: "Rent",
          description: "Monthly apartment rent",
          type: "expense",
        },
        {
          amount: 190,
          category: "Groceries",
          description: "Supermarket groceries",
          type: "expense",
        },
        {
          amount: 110,
          category: "Transportation",
          description: "Fuel and public transport",
          type: "expense",
        },
      ],

      categories: [
        { name: "Salary", type: "income", budget: 3000 },
        { name: "Freelance", type: "income", budget: 1000 },
        { name: "Investments", type: "income", budget: 500 },

        { name: "Rent", type: "expense", budget: 900 },
        { name: "Groceries", type: "expense", budget: 350 },
        { name: "Transportation", type: "expense", budget: 200 },
      ],
    },

    March: {
      categories: [
        { name: "Salary", type: "income", budget: null },
        { name: "Freelance", type: "income", budget: null },
        { name: "Investments", type: "income", budget: null },

        { name: "Rent", type: "expense", budget: null },
        { name: "Groceries", type: "expense", budget: null },
        { name: "Transportation", type: "expense", budget: null },
      ],
    },
  },
};

export const newMonthCategoryData = [
  { name: "Salary", type: "income", budget: null },
  { name: "Freelance", type: "income", budget: null },
  { name: "Investments", type: "income", budget: null },

  { name: "Rent", type: "expense", budget: null },
  { name: "Groceries", type: "expense", budget: null },
  { name: "Transportation", type: "expense", budget: null },
];

export default user;
