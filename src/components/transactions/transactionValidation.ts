import * as Yup from "yup";

function getValidationSchema(
  validateBudget?: (
    category: string,
    amount: number,
  ) => Promise<boolean> | boolean,
  validateExpense?: (
    type: string,
    amount: number,
  ) => Promise<boolean> | boolean,
  validateType?: (type: string, category: string) => Promise<boolean> | boolean,
) {
  return Yup.object({
    amount: Yup.number()
      .required("Amount is required")
      .min(1, "Amount must be greater than 0")

      // Budget check
      .test(
        "budget-check",
        "This transaction exceeds the category budget",
        async function (value) {
          const { category, type } = this.parent;

          if (!validateBudget || !value || type !== "expense") return true;

          const isValid = await validateBudget(category, value);

          return isValid;
        },
      )

      // Net income check
      .test(
        "netIncome-check",
        "This transaction exceeds the available balance",
        async function (value) {
          const { type } = this.parent;

          if (!validateExpense || !value || type !== "expense") return true;

          const isValid = await validateExpense(type, value);

          return isValid;
        },
      ),

    category: Yup.string().required("Category is required").min(2).max(50),

    description: Yup.string()
      .required("Description is required")
      .min(3)
      .max(200),

    type: Yup.string()
      .oneOf(["expense", "income"])
      .required("Transaction type is required")
      // Category type check
      .test(
        "Correct type-check",
        "This type is not correct for the category",
        async function (value) {
          const { type, category } = this.parent;

          if (!validateType || !value) return true;

          const isValid = await validateType(type, category);

          return isValid;
        },
      ),
  });
}

export default getValidationSchema;
