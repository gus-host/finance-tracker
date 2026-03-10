import { useFormik } from "formik";
import {
  type BudgetValues,
  type CategoryProps,
} from "../../types/budget/budgetForm.type";
import { createValidationSchema } from "./createValidationSchema";
import { ChevronLeft, Wallet } from "lucide-react";

const percentageOptions = [10, 20, 50, 70, 100];

export default function BudgetForm({
  netIncome,
  initialValues,
  mode = "create",
  onSubmit,
  toggleDrawer,
  categories,
}: CategoryProps) {
  const formik = useFormik<BudgetValues>({
    enableReinitialize: true,
    initialValues: {
      ...initialValues,
    },
    validationSchema: createValidationSchema(netIncome, categories),
    onSubmit,
  });

  const handlePercentSelect = (category: string, percent: number) => {
    const value = (percent / 100) * netIncome;

    formik.setFieldValue(category, Math.round(value));
  };

  return (
    <form onSubmit={formik.handleSubmit} className="">
      <ChevronLeft
        size={43}
        onClick={toggleDrawer}
        className="p-3 rounded-full border cursor-pointer"
      />
      <div className="flex flex-col items-center gap-2 my-3">
        <Wallet
          size={102}
          className="bg-primary-50 text-primary-600 p-6 rounded-full"
        />
        <p className="text-lg text-gray-500">
          <span className="capitalize">{mode}</span> Budget
        </p>
      </div>
      <h3 className="text-center py-3 text-lg sticky -top-10 bg-white text-gray-400">
        Available Income: ₦{" "}
        <span className="text-black text-2xl">{netIncome}</span>
      </h3>

      <ul className="flex flex-col gap-10">
        {categories.map((category) => (
          <li key={category} className="shadow-md p-4 rounded-md">
            <label className="text-lg mb-2 block text-start">{category}</label>

            {/* Amount input */}
            <input
              type="number"
              placeholder="Enter budget amount"
              value={formik.values[category]}
              onChange={(e) =>
                formik.setFieldValue(category, Number(e.target.value))
              }
              className="p-3 border border-gray-500 rounded-full text-lg placeholder:text-lg block w-full"
            />

            <div className="border-t border-gray-100 mt-8 mb-5 pt-3">
              <p className="text-gray-400 text-center font-normal">
                Or use percentage{" "}
              </p>
            </div>

            {/* Percentage selector */}
            <ul className="flex gap-2 flex-wrap justify-between mb-5">
              {percentageOptions.map((percent) => (
                <li
                  key={percent}
                  onClick={() => handlePercentSelect(category, percent)}
                  className="p-3 border-none bg-primary-50 text-primary-400 rounded-full cursor-pointer"
                >
                  {percent}%
                </li>
              ))}
            </ul>

            {/* Custom percent */}
            <input
              type="number"
              placeholder="Custom %"
              onChange={(e) =>
                handlePercentSelect(category, Number(e.target.value))
              }
              className="p-3 border border-gray-500 rounded-full text-lg placeholder:text-lg block w-full"
            />

            {formik.errors[category] && (
              <p className="text-red-500 text-sm">
                {formik.errors[category] as string}
              </p>
            )}
          </li>
        ))}
      </ul>

      <button
        type="submit"
        className="border-none bg-primary-600 text-white text-lg py-2 px-4 rounded-full cursor-pointer hover:bg-primary-400 transition-all text-center w-full my-10"
      >
        {mode === "edit" ? "Update Budget" : "Create Budget"}
      </button>
    </form>
  );
}
