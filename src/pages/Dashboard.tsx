import {
  getCoreRowModel,
  useReactTable,
  type Table,
} from "@tanstack/react-table";
import React, { useCallback } from "react";

import Container from "../components/layouts/Container";
import columns from "../data/expenses-table/expenseColumn.data";
import type { SortByTopExpenses } from "../types/sortByTopExpenses.type";
import ReuseableTable from "../components/ReuseableTable";
import DonutChart from "../components/DonutChart";
import type { SortByTopIncome } from "../types/sortByTopIncome.type";
import SecondaryHeading from "../components/topography/SecondaryHeading";
import { months } from "../data/months.data";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import type { TransactionFormValues } from "../types/transaction/transactionForm.type";
import type { Category } from "./Budget";
import financeData from "../data/category-pie-chart/category.data";
import type { CategoryChart } from "../types/categoryChart.type";
import { Receipt } from "lucide-react";

function Dashboard() {
  const { user } = useSelector((store: RootState) => store.app);
  const { monthYear } = useSelector((store: RootState) => store.app);

  const transactions =
    user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.transactions;

  const grossMoney = transactions?.reduce(
    (acc: number, cur: TransactionFormValues) => {
      return acc + cur.amount;
    },
    0,
  );

  const categoriesIncome = getCategoryArray("income") || [];
  const categoriesExpense = getCategoryArray("expense") || [];

  const donutData = [...categoriesExpense, ...categoriesIncome].map((c) => {
    const cat = financeData.find((f) => f.category === c);
    const amount = getAmount(cat?.category as string);
    const percent = grossMoney > 0 ? amount / grossMoney : 0;

    return { ...cat, percent: formatNumber(percent) };
  });

  const getTop = useCallback(
    function (categories?: string[]) {
      if (!categories) return [];

      return [
        ...categories.map((c: string) => {
          const amount = getAmount(c);
          const percent = amount / (grossMoney || 0);
          return { category: c, amount, percent: formatNumber(percent || 0) };
        }),
      ].sort((a, b) => b.amount - a.amount)[0];
    },
    [grossMoney],
  );

  const memoizedTopIncome = React.useMemo(
    () => [getTop(categoriesIncome)],
    [getTop],
  );
  const memoizedTopExpense = React.useMemo(
    () => [getTop(categoriesExpense)],
    [getTop],
  );
  console.log(memoizedTopExpense.length, memoizedTopIncome.length);

  const totalIncome = transactions?.reduce(
    (acc: number, cur: TransactionFormValues) => {
      return cur.type === "income" ? acc + cur.amount : acc;
    },
    0,
  );

  const totalExpenses = transactions?.reduce(
    (acc: number, cur: TransactionFormValues) => {
      return cur.type === "expense" ? acc + cur.amount : acc;
    },
    0,
  );

  const savings = totalIncome - totalExpenses;

  const tableExpense = useReactTable({
    data: memoizedTopIncome as SortByTopExpenses[],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
  const tableIcome = useReactTable({
    data: memoizedTopExpense as SortByTopIncome[],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const tables = [
    {
      title: "Expenses",
      table: tableExpense,
    },
    {
      title: "Income",
      table: tableIcome,
    },
  ];

  const data = [
    { title: "Total Income", value: "19,000" },
    { title: "Total Expenses", value: "19,000" },
    { title: "Total Savings", value: "19,000" },
  ];

  const filteredData = data.map((d) => ({
    ...d,
    value:
      d.title === "Total Income"
        ? totalIncome
        : d.title === "Total Expenses"
          ? totalExpenses
          : savings,
  }));

  function getAmount(category: string) {
    if (
      user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.transactions
    ) {
      return user?.[`${monthYear.year}`]?.[
        months?.[monthYear.month]
      ]?.transactions?.reduce((acc: number, cur: TransactionFormValues) => {
        if (cur?.category === category) {
          return acc + cur.amount;
        } else return acc;
      }, 0);
    }

    return 0;
  }

  function getCategoryArray(type: "income" | "expense") {
    return user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.categories
      ?.filter((t: Category) => t.type === type)
      ?.map((t: Category) => {
        return t.name;
      });
  }

  function formatNumber(num: number) {
    return Number((num * 100).toFixed(0));
  }

  // const donutData = useMemo(() => {
  //   return getDonutChartData();
  // }, [getDonutChartData]);

  return (
    <div>
      <Container>
        {" "}
        <SecondaryHeading>Income and Expenses Summary</SecondaryHeading>
        <ul className="grid grid-cols-3 gap-x-3 max-[500px]:flex max-[500px]:flex-col max-[500px]:items-stretch">
          {filteredData.map((d, i) => (
            <li
              key={i}
              className="border border-gray-100 rounded-md p-4 flex flex-col gap-3"
            >
              <p className="text-center text-gray-400 text-md">{d.title}</p>
              <span className="text-center text-3xl text-primary-600">
                ₦ {d?.value || 0}
              </span>
            </li>
          ))}
        </ul>
      </Container>

      <div className="grid grid-cols-5 gap-4 mt-4">
        <div className="col-span-3 col-start-1 max-[900px]:col-span-5">
          {" "}
          <Container>
            <SecondaryHeading className="mb-7">
              Top Income & Expenses
            </SecondaryHeading>

            {!memoizedTopExpense[0] || !memoizedTopIncome ? (
              <div className="flex flex-col gap-5 items-center">
                <Receipt
                  size={40}
                  className="text-primary-500 rounded-full p-4 bg-gray-50"
                />
                <p>
                  There are no data for this analysis! Create a transaction and
                  check again
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {tables.map((t, i) => (
                  <div key={i}>
                    {" "}
                    <SecondaryHeading className="text-xl text-gray-500">
                      {t.title}{" "}
                    </SecondaryHeading>
                    <ReuseableTable table={t.table as Table<unknown>} />
                  </div>
                ))}
              </div>
            )}
          </Container>
        </div>
        <div className="col-span-2 col-start-4 max-[900px]:col-span-5 max-[900px]:col-start-1 max-[900px]:row-start-1 max-[900px]:row-end-2">
          {" "}
          <Container>
            <SecondaryHeading>Category Allocation </SecondaryHeading>

            <DonutChart financeData={donutData as CategoryChart[]} />
          </Container>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
