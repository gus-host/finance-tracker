"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { store, type AppStore } from "./redux/store";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeRef = useRef<AppStore | null>(null);

  if (storeRef.current === null) {
    // create store only once
    storeRef.current = store();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
