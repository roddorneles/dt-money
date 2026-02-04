import { ArrowCircleDown, ArrowCircleUp, CurrencyDollar } from "phosphor-react";
import { SummaryCard, SummaryContainer } from "./style";
import { useContext } from "react";
import { TransactionsContext, type Transaction } from "../../contexts/TransactionsContext";

export function Summary() {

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

    return (
        <SummaryContainer>
            <SummaryCard>
                <header>
                    <span>Entradas</span>
                    <ArrowCircleUp size={32} color="#00b37e" />

                </header>
                <strong>R$ {summary.income}</strong>
            </SummaryCard>

            <SummaryCard>
                <header>
                    <span>Saídas</span>
                    <ArrowCircleDown size={32} color="#f75a68" />

                </header>
                <strong>R$ {summary.outcome}</strong>
            </SummaryCard>

            <SummaryCard variant="green">
                <header>
                    <span>Total</span>
                    <CurrencyDollar size={32} color="#fff" />

                </header>
                <strong>R$ {summary.total}</strong>
            </SummaryCard>

        </SummaryContainer>
    )

}