import clsx from "clsx";
import type { ReactNode } from "react";

function SecondaryHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <h2 className={clsx("text-2xl mb-5", className)}>{children} </h2>;
}

export default SecondaryHeading;
