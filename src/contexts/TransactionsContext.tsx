import { createContext } from "react";

export interface Transaction {
    id: number;
    description: string;
    type: "income" | "outcome";
    price: number;
    category: string;
    createdAt: string;
}

export interface TransactionsContextType {
    transactions: Transaction[];
    fetchTransactions: (query ?: string) => Promise<void>;
}

export const TransactionsContext = createContext({} as TransactionsContextType);