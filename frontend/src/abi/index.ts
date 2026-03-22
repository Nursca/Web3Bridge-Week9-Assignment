import type { Abi } from "viem";
import abiJson from "./tokenAbi.json";

export const abi = (abiJson as any).abi as Abi;