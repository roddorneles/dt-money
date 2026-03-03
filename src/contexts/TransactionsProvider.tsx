import { useEffect, useState, type ReactNode, useCallback } from "react";
import { TransactionsContext, type CreateTransactionInput, type Transaction } from "./TransactionsContext";
import { api } from "../lib/axios";

interface TransactionsProviderProps {
    children: ReactNode;
}

export function TransactionsProvider({ children }: TransactionsProviderProps) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    const createTransaction = useCallback(async (data: CreateTransactionInput) => {

        const { description, category, price, type } = data

        const response = await api.post('/transactions', {
            description,
            category,
            price,
            type,
            createdAt: new Date()
        })

        setTransactions((oldTransactions) => [response.data, ...oldTransactions])
    }, []);

    const fetchTransactions = useCallback(async (query?: string) => {

        const response = await api.get('/transactions', {
            params: {
                _sort: 'createdAt',
                _order: 'desc',
                q: query
            }
        });

        setTransactions(response.data);
    }, []);

    useEffect(() => {
        fetchTransactions();
    }, []);

    return (
        <TransactionsContext.Provider value={{ transactions, fetchTransactions, createTransaction }}>
            {children}
        </TransactionsContext.Provider>
    );
}
