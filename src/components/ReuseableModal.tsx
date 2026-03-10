"use client";
import { type ReactNode } from "react";
import { Portal } from "react-portal";
import Modal from "react-responsive-modal";
import ModalCancel from "../svgs/ModalCancel";

export default function ReuseableModal({
  onCloseModal,
  open,
  children,
}: {
  onCloseModal: () => void;
  open: boolean;
  children: ReactNode;
}) {
  return (
    <Portal>
      <Modal
        open={open}
        onClose={onCloseModal}
        center
        closeIcon={<ModalCancel />}
      >
        <div>{children}</div>
      </Modal>
    </Portal>
  );
}
