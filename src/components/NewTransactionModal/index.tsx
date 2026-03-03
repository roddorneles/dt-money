import * as Dialog from "@radix-ui/react-dialog";
import { CloseButton, Content, Overlay, TransactionType, TransactionTypeButton } from "./style";
import { ArrowCircleDown, ArrowCircleUp, X } from "phosphor-react";
import { Controller, useForm } from "react-hook-form";
import * as zod from 'zod';
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext } from "react";
import { TransactionsContext } from "../../contexts/TransactionsContext";
import { useContextSelector } from "use-context-selector";

const newTransactionFormSchema = zod.object({
    description: zod.string(),
    price: zod.number(),
    category: zod.string(),
    type: zod.enum(['income', 'outcome']),
})

type NewTransactionFormInputs = zod.infer<typeof newTransactionFormSchema>;

export function NewTransactionModal() {

    const createTransaction = useContextSelector(TransactionsContext,
        (context) => context.createTransaction
    );

    const {
        control,
        register,
        handleSubmit,
        reset
    } = useForm<NewTransactionFormInputs>({
        resolver: zodResolver(newTransactionFormSchema),
        defaultValues: {
            type: 'income'
        }
    });

    async function handleCreateNewTransaction(data: NewTransactionFormInputs) {

        const { description, category, price, type } = data

        createTransaction({
            description,
            price,
            category,
            type,
        })

        reset();
    }

    return (
        <Dialog.Portal>
            <Overlay />

            <Content>
                <Dialog.Title>Nova Transação</Dialog.Title>

                <form onSubmit={handleSubmit(handleCreateNewTransaction)}>

                    <input type="text" placeholder="Descrição" {...register('description')} />
                    <input type="number" placeholder="Preço" {...register('price', { valueAsNumber: true })} />
                    <input type="text" placeholder="Categoria" {...register('category')} />

                    <Controller
                        control={control}
                        name="type"
                        render={(props) => {
                            return (
                                <TransactionType onValueChange={props.field.onChange} value={props.field.value}>
                                    <TransactionTypeButton value="income" variant="income" type="button">
                                        <ArrowCircleUp size={24}>  </ArrowCircleUp>
                                        Entrada
                                    </TransactionTypeButton>
                                    <TransactionTypeButton value="outcome" variant="outcome" type="button">
                                        <ArrowCircleDown size={24}>  </ArrowCircleDown>
                                        Saída
                                    </TransactionTypeButton>
                                </TransactionType>)
                        }
                        }
                    />

                    <button type="submit">Cadastrar</button>
                </form>

                <CloseButton>
                    <X size={24} />
                </CloseButton>
            </Content>
        </Dialog.Portal>
    )

}