import clsx from "clsx";
import type { ReactNode } from "react";

function Button({
  children,
  onClick,
  className,
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      className={clsx(
        "border-none bg-primary-600 text-white text-lg py-2 px-4 rounded-md flex items-center gap-2 hover:bg-primary-400 transition-all",
        className,
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
