import {
  getCoreRowModel,
  useReactTable,
  type Table,
} from "@tanstack/react-table";
import { PlusCircle, Receipt } from "lucide-react";
import Drawer from "react-modern-drawer";

import Container from "../components/layouts/Container";
import SecondaryHeading from "../components/topography/SecondaryHeading";
import ReuseableTable from "../components/ReuseableTable";
import {
  type TransactionFormValues,
  type TransactionColums,
} from "../types/transaction/transactionForm.type";
import { useState } from "react";
import { useWindowSize } from "react-use";
import TransactionForm from "../components/transactions/TransactionForm";
import getTransactionColumn from "../data/transactions-table/transactionsColumn.data";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { months } from "../data/months.data";
import Button from "../components/ui/Button";
import { setUser } from "../redux/features/appSlice";
import toast from "react-hot-toast";

function Transactions() {
  const [mode, setMode] = useState<"create" | "edit" | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [initFormValues, setInitFormValues] = useState<TransactionFormValues>({
    amount: 0,
    category: "Groceries",
    description: "",
    type: "expense",
  });
  const { user } = useSelector((store: RootState) => store.app);
  const dispatch = useDispatch();
  const { monthYear } = useSelector((store: RootState) => store.app);
  const transactions =
    user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.transactions;
  const netIncome = transactions?.reduce(
    (acc: number, cur: { amount: number; type: string }) =>
      cur?.type === "income" ? acc + cur?.amount : acc - cur?.amount,
    0,
  );
  const date = new Date();

  function setInitForm(values: TransactionFormValues) {
    setInitFormValues(values);
  }

  function deleteTransaction(category: string) {
    if (
      user[`${date.getFullYear()}`][
        months[date.getMonth()]
      ]?.transactions?.find(
        (t: TransactionFormValues) => t.category === category,
      ).type === "income"
    ) {
      toast.error("You cannot delete this category of type income");
      return;
    }
    const userData = {
      ...user,
      [`${date.getFullYear()}`]: {
        ...user?.[`${date.getFullYear()}`],

        [months[date.getMonth()]]: {
          ...user?.[`${date.getFullYear()}`]?.[months[date.getMonth()]],

          transactions: user[`${date.getFullYear()}`][
            months[date.getMonth()]
          ]?.transactions?.filter(
            (t: TransactionFormValues) => t.category !== category,
          ),
        },
      },
    };

    localStorage.setItem("userData", JSON.stringify(userData));
    dispatch(setUser(userData));

    toast.success(`Transaction deleted successful`);
  }

  const openModal = () => {
    setIsOpenModal(true);
  };
  const closeModal = () => {
    setIsOpenModal(false);
  };

  const table = useReactTable({
    data: transactions as TransactionColums[],
    columns: getTransactionColumn(
      () => {
        setMode("edit");
        setIsOpen((s) => !s);
      },
      setInitForm,
      monthYear.month !== date.getMonth(),
      isOpenModal,
      closeModal,
      openModal,
      deleteTransaction,
    ),
    getCoreRowModel: getCoreRowModel(),
  });
  const { width } = useWindowSize();

  const toggleDrawer = () => {
    setMode(null);
    setIsOpen((prevState) => !prevState);
  };

  if (!transactions?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Receipt className="w-12 h-12 text-gray-400 mb-4" />
        <p className="text-lg font-medium">No transactions yet</p>
        <p className="text-gray-500 mb-4">
          Add your first income or expense to get started.
        </p>
        <Button
          className="cursor-pointer"
          onClick={() => {
            setMode("create");
            setIsOpen((s) => !s);
          }}
        >
          <span className="max-sm:hidden">Create</span> <PlusCircle />
        </Button>
        <ReuseableDrawer
          isOpen={isOpen}
          toggleDrawer={toggleDrawer}
          width={width}
          mode={mode}
          netIncome={netIncome}
          initValues={initFormValues}
          setInitForm={setInitForm}
        />
      </div>
    );
  }

  return (
    <>
      <Container>
        <div className="flex items-center justify-between">
          <div>
            <SecondaryHeading>Transactions</SecondaryHeading>
            <p className="text-md text-gray-600">
              View all transactions performed this month.
            </p>
          </div>
          <Button
            disabled={monthYear.month !== date.getMonth()}
            className={
              monthYear.month !== date.getMonth()
                ? "cursor-not-allowed "
                : "cursor-pointer"
            }
            onClick={() => {
              setInitFormValues({
                amount: 0,
                category: "Grocery",
                description: "",
                type: "income",
              });
              setMode("create");

              setIsOpen((s) => !s);
            }}
          >
            <span className="max-sm:hidden">Create</span> <PlusCircle />
          </Button>
        </div>
        <div className="flex items-center justify-between mt-6 text-lg">
          <h3>Net Income: </h3>
          <span className="text-2xl">₦ {netIncome}</span>
        </div>
        <div className="mt-8">
          <ReuseableTable table={table as Table<unknown>} />
        </div>
        <ReuseableDrawer
          isOpen={isOpen}
          toggleDrawer={toggleDrawer}
          width={width}
          mode={mode}
          netIncome={netIncome}
          initValues={initFormValues}
          setInitForm={setInitForm}
        />
      </Container>
    </>
  );
}

function ReuseableDrawer({
  isOpen,
  toggleDrawer,
  width,
  mode,
  netIncome,
  initValues,
  setInitForm,
}: {
  isOpen: boolean;
  toggleDrawer: () => void;
  width: number;
  mode: "create" | "edit" | null;
  netIncome: number;
  initValues: TransactionFormValues;
  setInitForm: (values: TransactionFormValues) => void;
}) {
  const { user } = useSelector((store: RootState) => store.app);
  const dispatch = useDispatch();
  const { monthYear } = useSelector((store: RootState) => store.app);

  const categories =
    user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.categories;
  //   const transactions =
  //     user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.transactions;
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
      <TransactionForm
        mode={mode}
        initialValues={initValues}
        onSubmit={async (values) => {
          const newUserData = {
            ...user,
            [`${date.getFullYear()}`]: {
              ...user?.[`${date.getFullYear()}`],

              [months[date.getMonth()]]: {
                ...user?.[`${date.getFullYear()}`]?.[months[date.getMonth()]],

                transactions:
                  mode === "create"
                    ? [
                        values,
                        ...(user[`${date.getFullYear()}`][
                          months[date.getMonth()]
                        ]?.transactions || []),
                      ]
                    : user[`${date.getFullYear()}`][
                        months[date.getMonth()]
                      ]?.transactions?.map((t: TransactionFormValues) => {
                        if (t.category === values.category) return values;
                        return t;
                      }),
              },
            },
          };
          // console.log(newUserData);
          localStorage.setItem("userData", JSON.stringify(newUserData));
          dispatch(setUser(newUserData));
          toggleDrawer();
          setInitForm({
            amount: 0,
            category: "Grocery",
            description: "",
            type: "expense",
          });
          toast.success(`${mode} transaction successful`);
        }}
        validateBudget={async (category, amount) => {
          const budget = categories?.find(
            (c: { name: string }) => c.name === category,
          )?.["budget"];
          if (!budget) return true;
          return Number(amount) <= budget;
        }}
        validateExpense={async (type, amount) => {
          if (type === "expense") {
            return Number(amount) < netIncome;
          }
          return true;
        }}
        validateType={async (type, category) => {
          const originaltype = categories?.find(
            (c: { name: string }) => c.name === category,
          )?.["type"];

          return originaltype === type;
        }}
        toggleDrawer={toggleDrawer}
      />
    </Drawer>
  );
}

export default Transactions;
