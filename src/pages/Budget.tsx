import { useState } from "react";
import Drawer from "react-modern-drawer";

import Container from "../components/layouts/Container";
import SecondaryHeading from "../components/topography/SecondaryHeading";
import { useWindowSize } from "react-use";
import BudgetForm from "../components/budget/BudgetForm";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { months } from "../data/months.data";
import { PlusCircle, Receipt } from "lucide-react";
import ButtonUI from "../components/ui/Button";
import type { TransactionFormValues } from "../types/transaction/transactionForm.type";
import type { BudgetValues } from "../types/budget/budgetForm.type";
import { setUser } from "../redux/features/appSlice";
import toast from "react-hot-toast";

export type Category = {
  budget: number | null;
  type: "income" | "expense";
  name: string;
};

type InitValue = Record<string, string | number | null>;

function Budget() {
  const [mode, setMode] = useState<"create" | "edit" | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const toggleDrawer = () => {
    setMode(null);
    setIsOpen((prevState) => !prevState);
  };
  const { width } = useWindowSize();

  const { user, monthYear } = useSelector((store: RootState) => store.app);
  const isBudget = user?.[`${monthYear.year}`]?.[
    months?.[monthYear.month]
  ]?.categories.some(
    (c: Category) => c.type === "expense" && typeof c.budget === "number",
  );

  const obj: InitValue = {};
  user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.categories?.forEach(
    (c: Category) => {
      if (c.type === "expense") obj[c.name] = c.budget ? c.budget : 0;
    },
  );
  const [initialValue] = useState(obj);

  if (!isBudget) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Receipt className="w-12 h-12 text-gray-400 mb-4" />
        <p className="text-lg font-medium">No Budget yet</p>
        <p className="text-gray-500 mb-4">
          Create your budget for this month to maximize your income, and save
          for the month.
        </p>
        <ButtonUI
          className="cursor-pointer"
          onClick={() => {
            setMode("create");
            setIsOpen((s) => !s);
          }}
        >
          <span className="max-sm:hidden">Create</span> <PlusCircle />
        </ButtonUI>

        <ReuseableDrawer
          isOpen={isOpen}
          toggleDrawer={toggleDrawer}
          width={width}
          mode={mode}
          initialValue={initialValue}
        />
      </div>
    );
  }
  return (
    <div>
      <Container>
        {" "}
        <SecondaryHeading className="mb-5">
          Budget for {months[monthYear.month]} {monthYear.year}
        </SecondaryHeading>
        <p className="mb-10 text-lg text-gray-500">
          A budget helps you save for the month. Your budget will help you
          control your expenses this month
        </p>
        <div>
          <div className="flex justify-end">
            {" "}
            <button
              className="px-4 py-2 rounded-full bg-transparent border border-primary-400 text-primary-400 mb-4 hover:bg-gray-50 hover:text-primary-600 cursor-pointer"
              onClick={() => {
                setMode("edit");
                setIsOpen(true);
              }}
            >
              Edit
            </button>
          </div>

          <ul className="flex flex-col gap-4">
            {Object.keys(obj).map((category, i) => (
              <li key={i} className="flex items-center justify-between">
                <h3 className="text-xl text-gray-500 font-medium">
                  {category}
                </h3>
                <p className="text-2xl">₦ {obj?.[category]}</p>
              </li>
            ))}
          </ul>
        </div>
        <ReuseableDrawer
          isOpen={isOpen}
          toggleDrawer={toggleDrawer}
          width={width}
          mode={mode}
          initialValue={initialValue}
        />
      </Container>
    </div>
  );
}

function ReuseableDrawer({
  isOpen,
  toggleDrawer,
  width,
  mode,
  initialValue,
}: {
  isOpen: boolean;
  toggleDrawer: () => void;
  width: number;
  mode: "create" | "edit" | null;
  initialValue: InitValue;
}) {
  const obj: Record<string, string | number | null> = {};
  const { user } = useSelector((store: RootState) => store.app);
  const { monthYear } = useSelector((store: RootState) => store.app);
  user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.categories?.forEach(
    (c: Category) => {
      if (c.type === "expense") obj[c.name] = c.budget ? c.budget : 0;
    },
  );
  const availabeIncome = user?.[`${monthYear.year}`]?.[
    months?.[monthYear.month]
  ]?.transactions?.reduce((acc: number, cur: TransactionFormValues) => {
    return cur.type === "income" ? acc + cur.amount : acc;
  }, 0);

  const dispatch = useDispatch();
  const date = new Date();

  return (
    <Drawer
      open={isOpen}
      onClose={() => {
        toggleDrawer();
      }}
      direction="right"
      className="rounded-l-lg py-10 px-4 overflow-y-scroll"
      style={{
        zIndex: 9999,
        maxWidth: 500,
      }}
      size={width < 640 ? width : "80%"}
    >
      <BudgetForm
        netIncome={availabeIncome || 0}
        mode={mode as "create" | "edit"}
        initialValues={initialValue as BudgetValues}
        toggleDrawer={toggleDrawer}
        onSubmit={(values) => {
          const newUserData = {
            ...user,
            [`${date.getFullYear()}`]: {
              ...user?.[`${date.getFullYear()}`],

              [months[date.getMonth()]]: {
                ...user?.[`${date.getFullYear()}`]?.[months[date.getMonth()]],

                categories: user[`${date.getFullYear()}`][
                  months[date.getMonth()]
                ]?.categories?.map(
                  (t: {
                    name: string;
                    budget: number;
                    type: "expense" | "income";
                  }) => {
                    return { ...t, budget: values?.[t.name] };
                  },
                ),
              },
            },
          };
          // console.log(newUserData);
          localStorage.setItem("userData", JSON.stringify(newUserData));
          dispatch(setUser(newUserData));
          toggleDrawer();

          toast.success(
            `${mode === "create" ? "Created" : "Edited"} budget successful`,
          );
        }}
        categories={Object.keys(obj)}
      />
    </Drawer>
  );
}

export default Budget;
