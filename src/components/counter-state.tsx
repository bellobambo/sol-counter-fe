import { useEffect, useState } from "react";
import type { IdlAccounts } from "@coral-xyz/anchor";
import { useConnection } from "@solana/wallet-adapter-react";

import { useCounterProgram } from "../anchor/setup";
import { getCounterPDA } from "../anchor/setup";
import type { Counter } from "../anchor/idl";

export default function CounterState() {
  const { connection } = useConnection();
  const { program } = useCounterProgram();

  const [counterData, setCounterData] =
    useState<IdlAccounts<Counter>["counter"] | null>(null);

  useEffect(() => {
    if (!program) return;

    const [counterPDA] = getCounterPDA(program.programId);

    // Fetch initial account data
    program.account.counter.fetch(counterPDA).then((data) => {
      setCounterData(data);
    });

    // Subscribe to account change
    const subscriptionId = connection.onAccountChange(
      counterPDA,
      (accountInfo) => {
        setCounterData(
          program.coder.accounts.decode("counter", accountInfo.data)
        );
      }
    );

    return () => {
      connection.removeAccountChangeListener(subscriptionId);
    };
  }, [program, connection]);

  return <p className="text-lg">Count: {counterData?.count?.toString()}</p>;
}
