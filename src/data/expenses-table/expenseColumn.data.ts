import { createColumnHelper } from "@tanstack/react-table";
import type { SortByTopIncome } from "../../types/sortByTopIncome.type";

const columnHelper = createColumnHelper<SortByTopIncome>();
const columns = [
  columnHelper.accessor("category", {
    header: () => "Category",
    cell: (info) => info?.getValue() || "-",
  }),
  columnHelper.accessor("amount", {
    id: "amount",
    cell: (info) => info?.getValue(),
    header: () => "Amount (₦)",
  }),
  columnHelper.accessor("percent", {
    header: () => "Percentage (%)",
    cell: (info) => info?.renderValue(),
  }),
];

export default columns;
