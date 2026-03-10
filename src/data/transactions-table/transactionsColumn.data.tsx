import { createColumnHelper } from "@tanstack/react-table";
import type {
  TransactionColums,
  TransactionFormValues,
} from "../../types/transaction/transactionForm.type";
import clsx from "clsx";
import { Button, Dialog, DialogTrigger, Popover } from "react-aria-components";
import ButtonDelete from "../../components/ui/Button";
import { Delete, Edit, MoreHorizontal } from "lucide-react";
import ReuseableModal from "../../components/ReuseableModal";

const columnHelper = createColumnHelper<TransactionColums>();
function getTransactionColumn(
  setEditMode: () => void,
  setFormValues: (values: TransactionFormValues) => void,
  isDisableAction: boolean,
  open: boolean,
  closeModal: () => void,
  openModal: () => void,
  deleteTransaction: (category: string) => void,
) {
  const columns = [
    columnHelper.accessor("category", {
      header: () => "Category",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("amount", {
      id: "amount",
      cell: (info) => info.getValue(),
      header: () => "Amount (₦)",
    }),
    columnHelper.accessor("description", {
      header: () => "Description",
      cell: (info) => info.renderValue(),
    }),
    columnHelper.accessor("type", {
      header: () => "Category type",
      cell: (info) => (
        <span
          className={clsx(
            "py-1 px-4 rounded-full border text-sm inline-block",
            info.getValue() === "expense"
              ? "border-red-500 text-red-500"
              : "border-green-500 text-green-500",
          )}
        >
          {info.getValue()}
        </span>
      ),
    }),
    columnHelper.accessor("actions", {
      header: () => "Actions",
      cell: (info) => {
        // const d = m;
        if (isDisableAction)
          return (
            <MoreHorizontal
              width={32}
              height={32}
              className={clsx(
                "p-1 rounded-full hover:bg-gray-100 cursor-pointer",
                isDisableAction ? "cursor-not-allowed" : "cursor-auto",
              )}
            />
          );
        return (
          <DialogTrigger>
            <div
              className={clsx(
                "flex justify-center",
                isDisableAction ? "cursor-not-allowed" : "cursor-auto",
              )}
            >
              <Button className="px-3 py-1 whitespace-nowrap">
                <MoreHorizontal
                  width={32}
                  height={32}
                  className="p-1 rounded-full hover:bg-gray-100 cursor-pointer"
                />
              </Button>
            </div>
            <Popover
              className={
                "bg-white border border-gray-100 shadow-sm rounded-lg overflow-hidden"
              }
            >
              <Dialog>
                <ul className="flex-col text-xs py-2 ">
                  <li
                    className="rounded-full py-1 px-2 flex items-center gap-1 cursor-pointer hover:bg-gray-100"
                    onClick={() => {
                      setFormValues(info?.row?.original);
                      setEditMode();
                    }}
                  >
                    <Edit size={18} width={18} height={18} /> <span>Edit</span>
                  </li>
                  <li
                    className="rounded-full py-1 px-2 flex items-center gap-1 cursor-pointer hover:bg-gray-100"
                    onClick={openModal}
                  >
                    <Delete size={18} width={18} height={18} />{" "}
                    <span>Delete</span>
                  </li>
                </ul>
              </Dialog>
            </Popover>
            <ReuseableModal open={open} onCloseModal={closeModal}>
              <div className="flex flex-col gap-5 mb-4 items-center py-5">
                <h3 className="text-2xl">Delete Transaction?</h3>
                <p className="text-lg text-gray-600">
                  This will affect the total net income. This action cannot be
                  undone
                </p>
              </div>
              <div className="flex gap-3 items-center justify-center ">
                <ButtonDelete
                  className="bg-transparent border! border-primary-600! rounded-full! text-primary-500! hover:text-white! cursor-pointer"
                  onClick={closeModal}
                >
                  Cancel
                </ButtonDelete>
                <ButtonDelete
                  className="rounded-full! cursor-pointer"
                  onClick={() => {
                    deleteTransaction(info?.row?.original?.category);
                    closeModal();
                  }}
                >
                  Delete
                </ButtonDelete>
              </div>
            </ReuseableModal>
          </DialogTrigger>
        );
      },
    }),
  ];
  return columns;
}

export default getTransactionColumn;
