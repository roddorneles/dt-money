import * as Dialog from "@radix-ui/react-dialog";
import { CloseButton, Content, Overlay, TransactionType, TransactionTypeButton } from "./style";
import { ArrowCircleDown, ArrowCircleUp, X } from "phosphor-react";

export function NewTransactionModal() {

    return (
        <Dialog.Portal>
            <Overlay />

            <Content>
                <Dialog.Title>Nova Transação</Dialog.Title>

                <form action="submit">

                    <input type="text" placeholder="Descrição" />
                    <input type="number" placeholder="Preço" />
                    <input type="text" placeholder="Categoria" />

                    <TransactionType>
                        <TransactionTypeButton value="income" variant="income" type="button">
                            <ArrowCircleUp size={24}>  </ArrowCircleUp>
                            Entrada
                        </TransactionTypeButton>
                        <TransactionTypeButton value="outcome" variant="outcome" type="button">
                            <ArrowCircleDown size={24}>  </ArrowCircleDown>
                            Saída
                        </TransactionTypeButton>
                    </TransactionType>

                    <button type="submit">Cadastrar</button>
                </form>

                <CloseButton>
                    <X size={24} />
                </CloseButton>
            </Content>
        </Dialog.Portal>
    )

}