import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { Summary } from "../../components/Summary";
import { SearchForm } from "./components/SearchForm";
import { PriceHighlight, TransactionsContainer, TransactionsTable } from "./style";

interface Transaction {
    id: number,
    description: string,
    type: "income" | "outcome",
    price: number,
    category: string,
    createdAt: string
}

export function Transactions() {

    const [transactions, setTransactions] = useState<Transaction[]>([]);

    useEffect(() => {
        async function loadTransactions() {
            const response = await fetch("http://localhost:3333/transactions");
            const data = await response.json();

            const formattedTransactions: Transaction[] = [];

            data.forEach((transaction) => {
                console.log(transaction);

                formattedTransactions.push(
                    {
                        id: transaction.id,
                        description: transaction.description,
                        type: (transaction.type === "credit") ? "income" : "outcome",
                        price: transaction.value,
                        createdAt: transaction.date,
                        category: transaction.category
                    }
                )

            });

            console.log(data);
            setTransactions(formattedTransactions);
        }

        loadTransactions();
    }, [])

    return (
        <div>
            <Header />
            <Summary />
            <TransactionsContainer>
                <SearchForm />
                <TransactionsTable>
                    <tbody>

                        {
                            transactions.map((transaction) => {
                                return (
                                    <tr key={transaction.id}>
                                        <td width="50%" >{transaction.description}</td>
                                        <td >
                                            <PriceHighlight variant={transaction.type} >
                                                R$ {transaction.price}
                                            </PriceHighlight>
                                        </td>
                                        <td>{transaction.category}</td>
                                        <td>{transaction.createdAt}</td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </TransactionsTable>
            </TransactionsContainer>

        </div >
    )
}