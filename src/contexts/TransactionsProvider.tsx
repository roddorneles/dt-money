import { useEffect, useState, type ReactNode } from "react";
import { TransactionsContext, type Transaction } from "./TransactionsContext";

interface TransactionsProviderProps {
    children: ReactNode;
}

export function TransactionsProvider({ children }: TransactionsProviderProps) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    async function loadTransactions() {
        const response = await fetch("http://localhost:3333/transactions");
        const data = await response.json();

        console.log(data);
        setTransactions(data);
    }

    const totalCost = transactions.reduce((acc: number, item: Transaction) => {

        if (item.type === 'income') {
            return acc + item.price;
        }
        else {
            return acc - item.price;
        }

    }, 0);

    useEffect(() => {
        loadTransactions();
    }, []);

    return (
        <TransactionsContext.Provider value={{ transactions, totalCost }}>
            {children}
        </TransactionsContext.Provider>
    );
}
