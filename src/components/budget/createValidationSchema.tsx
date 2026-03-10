import * as Yup from "yup";

export function createValidationSchema(
  netIncome: number,
  categories: string[],
) {
  return Yup.object(
    categories.reduce(
      (acc, category) => {
        acc[category] = Yup.number()
          .min(0, "Budget must be positive")
          .test(
            "net-income-check",
            "Budget exceeds available income",
            function () {
              const values = this.parent;

              const total = Object.values(values).reduce(
                (sum: number, v: unknown) => sum + (Number(v) || 0),
                0,
              );

              if (netIncome === 0) {
                return this.createError({
                  message: "Cannot create budget when net income is zero",
                });
              }

              if (total > netIncome) {
                return this.createError({
                  message: "Total budgets exceed net income",
                });
              }

              return true;
            },
          );

        return acc;
      },
      {} as Record<string, any>,
    ),
  );
}
