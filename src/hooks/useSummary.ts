import { useContext } from "react";
import { TransactionsContext, type Transaction } from "../contexts/TransactionsContext";

export function useSummary() {

    const { transactions } = useContext(TransactionsContext)

    const summary = transactions.reduce((acc, item: Transaction) => {
        if (item.type === 'income') {
            acc.income += item.price;
            acc.total += item.price
        }
        if (item.type === 'outcome') {
            acc.outcome += item.price;
            acc.total -= item.price
        }

        return acc;

    }, {
        outcome: 0,
        income: 0,
        total: 0
    });

    return summary;
}