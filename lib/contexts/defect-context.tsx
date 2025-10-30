"use client";

import {
  createContext,
  useContext,
  useState
} from "react";

import { useApi } from "../api/roll";
import { COLOR_MAP } from "../constants";

export type ColorMapType = {
  Stain: string;
  Hole: string;
  Knot: string;
  Slub: string;
  Default: string;
};

interface ContextType {

  // selected: null;
  // setSelected: Dispatch<SetStateAction<null>>;
  loading: boolean;
  COLOR_MAP: ColorMapType;
}

const Context = createContext<ContextType | undefined>(undefined);
const API_BASE_URL = ''

export const Provider = ({ children }: any) => {
  const { data, loading } = useApi(
    `${API_BASE_URL}/endpoint`,
  
    null
  );

  const [selected, setSelected] =
    useState< null>(null);

  const value = {
    loading,
    COLOR_MAP,
  };

  return (
    <Context.Provider value={value}>{children}</Context.Provider>
  );
};

export const useContextObject = () => {
  const context = useContext(Context);
  if (context === undefined) {
    throw new Error("useContextObject must be used within a Provider");
  }
  return context;
};
