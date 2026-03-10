import { useFormik } from "formik";
import type {
  TransactionFormProps,
  TransactionFormValues,
} from "../../types/transaction/transactionForm.type";
import getValidationSchema from "./transactionValidation";
import { ArrowRightLeft, ChevronLeft } from "lucide-react";
import type { RootState } from "../../redux/store";
import { useSelector } from "react-redux";
import { months } from "../../data/months.data";

export default function TransactionForm({
  initialValues,
  mode = "create",
  onSubmit,
  validateBudget,
  validateExpense,
  validateType,
  toggleDrawer,
}: TransactionFormProps) {
  const { user } = useSelector((store: RootState) => store.app);
  const { monthYear } = useSelector((store: RootState) => store.app);
  const categories =
    user?.[`${monthYear.year}`]?.[months?.[monthYear.month]]?.categories;
  const validationSchema = getValidationSchema?.(
    validateBudget,
    validateExpense,
    validateType,
  );

  const formik = useFormik({
    initialValues: initialValues as TransactionFormValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values, helpers) => {
      await onSubmit(values);
      helpers.setSubmitting(false);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-4">
      <ChevronLeft
        size={43}
        onClick={toggleDrawer}
        className="p-3 rounded-full border cursor-pointer"
      />
      <div className="flex flex-col items-center gap-2">
        <ArrowRightLeft
          size={102}
          className="bg-primary-50 text-primary-600 p-6 rounded-full"
        />
        <p className="text-lg text-gray-500">
          <span className="capitalize">{mode}</span> Transaction
        </p>
      </div>
      {/* Amount */}
      <div className="flex flex-col gap-2">
        <label htmlFor="amount" className="text-lg text-start">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          name="amount"
          placeholder="Amount"
          className="p-3 border border-gray-500 rounded-full text-lg placeholder:text-lg block"
          value={formik.values.amount}
          onChange={formik.handleChange}
        />
        {formik.errors.amount && formik.touched.amount && (
          <p className="text-red-400 text-sm">{formik.errors.amount}</p>
        )}
      </div>

      {/* Category */}
      <div className="flex flex-col gap-2">
        <label htmlFor="category" className="text-lg text-start">
          Category
        </label>
        <select
          name="category"
          value={formik.values.category}
          onChange={formik.handleChange}
          className="p-3 border border-gray-500 rounded-full text-lg placeholder:text-lg block w-full"
        >
          {categories?.map((c: { name: string }, i: number) => (
            <option key={i} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        {formik.errors.category && formik.touched.category && (
          <p className="text-red-400 text-sm">{formik.errors.category}</p>
        )}
      </div>

      {/* Description */}
      <div className="flex flex-col gap-2">
        <label htmlFor="description" className="text-lg text-start">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="Description"
          className="p-3 border border-gray-500 rounded-lg text-lg placeholder:text-lg block w-full"
          value={formik.values.description}
          onChange={formik.handleChange}
        />
        {formik.errors.description && formik.touched.description && (
          <p className="text-red-400 text-sm">{formik.errors.description}</p>
        )}
      </div>

      {/* Type */}
      <div>
        <label htmlFor="type" className="text-lg text-start block">
          Type
        </label>
        <select
          name="type"
          className="p-3 border border-gray-500 rounded-full text-lg placeholder:text-lg block w-full"
          value={formik.values.type}
          onChange={formik.handleChange}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        {formik.errors.type && formik.touched.type && (
          <p className="text-red-400 text-sm">{formik.errors.type}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={formik.isSubmitting}
        className="border-none bg-primary-600 text-white text-lg py-2 px-4 rounded-full cursor-pointer hover:bg-primary-400 transition-all text-center w-full my-10"
      >
        {mode === "edit" ? "Update Transaction" : "Create Transaction"}
      </button>
    </form>
  );
}
