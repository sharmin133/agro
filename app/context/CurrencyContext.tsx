"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface CurrencyContextType {
  currency: string;
  setCurrency: (cur: string) => void;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: "BDT",
  setCurrency: () => {},
});

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrencyState] = useState("BDT");

  useEffect(() => {
    const savedCurrency = localStorage.getItem("currency");
    if (savedCurrency) setCurrencyState(savedCurrency);
  }, []);

  const setCurrency = (cur: string) => {
    setCurrencyState(cur);
    localStorage.setItem("currency", cur);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
