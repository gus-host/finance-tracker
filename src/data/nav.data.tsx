import { ArrowLeftRight, LayoutDashboard, Tags, Wallet } from "lucide-react";

export const navData = [
  { to: "/", text: "Dashboard", Icon: LayoutDashboard },
  { to: "/transactions", text: "Transactions", Icon: ArrowLeftRight },
  { to: "/budget", text: "Budget", Icon: Wallet },
  { to: "/categories", text: "Categories", Icon: Tags },
];
