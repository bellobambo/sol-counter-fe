import { useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { getCounterPDA, useCounterProgram } from "../anchor/setup";

export default function IncrementButton() {
    const { publicKey, sendTransaction } = useWallet();
    const { connection } = useConnection();
    const { program } = useCounterProgram();
    const [isLoading, setIsLoading] = useState(false);

    const onClick = async () => {
        if (!publicKey) return;

        setIsLoading(true);

        try {
            const [counterPDA] = getCounterPDA(program.programId);

            // Create a transaction to invoke the increment function 
            const transaction = await program.methods
                .increment() // This takes no arguments so we don't need to pass anything
                .accountsStrict({
                    counter: counterPDA,
                })
                .transaction();

            const transactionSignature = await sendTransaction(
                transaction,
                connection
            );

            console.log(`View on explorer: https://solana.fm/tx/${transactionSignature}?cluster=devnet-alpha`);

        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                className="w-24"
                onClick={onClick}
                disabled={!publicKey}
            >
                {isLoading ? "Loading" : "Increment"}
            </button>
        </>
    );
}
