import clsx from "clsx";
import type { ReactNode } from "react";

interface ContainerProps {
  className?: string;
  children: ReactNode;
}
function Container({ className, children }: ContainerProps) {
  return (
    <div className={clsx("bg-white px-4 py-5 rounded-lg", className)}>
      {children}
    </div>
  );
}

export default Container;
