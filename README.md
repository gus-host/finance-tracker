# Finance Tracker — Project Write-Up

## What I built

**Finance Tracker** is a small web app that helps users track monthly finances. It is organized by **year → month → { transactions, categories }** and uses **6 consistent categories** (3 income, 3 expense) across months. The app provides:

- Monthly summaries (income, expenses, savings)
- Top income & expense categories
- A donut chart showing category allocation
- CRUD for transactions in the *current* month
- Budget allocation per category

---

## Why I made certain choices (Design decisions)

### 1. Initial month data & multi-month view
When the app first loads you will see data for the month of February even though you are not in that month. 

**Why:** This prevents an empty dashboard on first run and lets users explore historical reports immediately. The current month remains selectable and editable for creating transactions and budgets.

### 2. Read‑only historical months
You **cannot** perform CRUD operations on transactions for previous months (for example, you cannot delete a February transaction when viewing March).

**Why:** Historical data stays immutable so reports remain stable and trustworthy.

### 3. Validation rules for transactions
To keep financial data realistic and consistent, I added multiple validation layers:

#### a. Prevent expense that causes negative net income
- **Net income** = `sum(income) - sum(expense)`
- You cannot create an expense that would make net income negative.

**Why:** Prevents unrealistic states — you can’t spend money you don’t have.

#### b. Budget-aware expense validation
- If a budget exists for the month, you cannot add an expense that would exceed that category’s budget.

**Why:** Enforces budgeting discipline and helps protect monthly savings goals.

#### c. Category/type consistency
- You cannot select a category with the wrong type (e.g., set `Salary` as an `expense`).

**Why:** Keeps income and expense semantics coherent and prevents data corruption.

### 4. Protect income transactions from deletion
The app prevents deletion of a transaction whose **category type is `income`**.

**Why:** Avoids accidental removal of income that could corrupt budget calculations or produce negative net results.

### 5. Budget creation validation
When creating/editing budgets, the **sum of category budgets cannot exceed available income** (gross income = sum of income transactions for that month).

**Why:** Ensures budgets remain realistic and always backed by the month’s income.

### 6. Percent-based budgets
Users can allocate budgets as **percentages** of available income rather than flat amounts.

**Why:** Makes budgets scale automatically with changing income.

---

## Implementation notes

- Data shape: `UserData = { [year: string]: { [month: string]: MonthData } }` where `MonthData = { transactions?: Transaction[]; categories: Category[] }`.
- Categories are consistent across months (6 categories total: 3 income, 3 expense).
- Form handling is built with **Formik** and `enableReinitialize` so the form populates correctly in edit mode.
- All derived values (top categories, donut data, totals) are memoized with `useMemo` / `useCallback` to avoid unnecessary renders.
- Local state is synced to `localStorage` and initialized once on app load. Redux is used for global state (`app` slice).

---

## What I’d improve with more time

- **Category management UI**: allow users to add/edit/delete categories and set default budgets. 
- **Global category store** so editing a category can optionally apply to future months.

---

## Challenges I faced

The major technical challenge was an **infinite render / update loop** caused by passing non-stable derived data (e.g., `[{ topExpense }]`) into third-party components (a table and a donut chart). Chart/table libraries internally call `setState` for animations and tooltips; when they receive a new array/object reference each render, they keep restarting animations and setting state → causing an infinite loop.

**How I fixed it:**

- Memoized derived data (`topIncome`, `topExpense`, donut data) using `useMemo`/`useCallback` and passed stable arrays to the chart/table.
- Tracked the functions that were causing the rerendering and used react callback on then while only specifying field that I wanted to be recalculated without causing several renders.


These changes stabilized props and stopped repeated setState calls in the chart/table internals.

---

## Time spent (approx.)

I started the project on a Sunday and worked for roughly **2 days** to implement features, validation, and fixes.

---

