import { AnchorProvider, Program } from "@coral-xyz/anchor";
import { useAnchorWallet, useConnection } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { useMemo } from "react";

import { IDL, type Counter } from "./idl";

/**
 * Hook to access program safely
 */
export function useCounterProgram() {
  const { connection } = useConnection();
  const wallet = useAnchorWallet();

  const program = useMemo(() => {
    if (!wallet) {
      return new Program<Counter>(IDL, { connection });
    }

    const provider = new AnchorProvider(
      connection,
      wallet,
      AnchorProvider.defaultOptions()
    );

    return new Program<Counter>(IDL, provider);
  }, [connection, wallet]);

  return { program };
}

/**
 * Centralized PDA derivation
 */
export function getCounterPDA(programId: PublicKey) {
  return PublicKey.findProgramAddressSync(
    [new TextEncoder().encode("counter")],
    programId
  );
}
