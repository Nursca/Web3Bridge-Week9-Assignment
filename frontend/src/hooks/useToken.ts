import { useReadContract, useWriteContract, usePublicClient, useAccount, useSwitchChain } from "wagmi";
import { abi } from "../abi";
import { CONTRACT_ADDRESS, CHAIN_ID } from "../constants";

export function useToken(address?: `0x${string}`) {
  const { chain } = useAccount();
  const { switchChainAsync } = useSwitchChain();
  const publicClient = usePublicClient({ chainId: CHAIN_ID });

  const balance = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    chainId: CHAIN_ID,
  });

  const totalSupply = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "totalSupply",
    chainId: CHAIN_ID,
  });

  const maxSupply = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "MAX_SUPPLY",
    chainId: CHAIN_ID,
  });

  const cooldown = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "getRemainingCooldown",
    args: address ? [address] : undefined,
    chainId: CHAIN_ID,
  });
  
  const owner = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "owner",
    chainId: CHAIN_ID,
  });

  const { writeContractAsync, isPending: isWritePending } = useWriteContract();

  const ensureCorrectChain = async () => {
    if (chain?.id !== CHAIN_ID) {
      await switchChainAsync({ chainId: CHAIN_ID });
    }
  };

  const requestToken = async () => {
    if (!publicClient) throw new Error("Public client not found");
    
    await ensureCorrectChain();

    const hash = await writeContractAsync({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi,
      functionName: "requestToken",
      chainId: CHAIN_ID,
    });

    await publicClient.waitForTransactionReceipt({ hash });
  };

  const transfer = async (to: string, amount: bigint) => {
    if (!publicClient) throw new Error("Public client not found");
    
    await ensureCorrectChain();

    const hash = await writeContractAsync({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi,
      functionName: "transfer",
      args: [to as `0x${string}`, amount],
      chainId: CHAIN_ID,
    });

    await publicClient.waitForTransactionReceipt({ hash });
  };

  const mint = async (to: string, amount: bigint) => {
    if (!publicClient) throw new Error("Public client not found");

    await ensureCorrectChain();

    const hash = await writeContractAsync({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi,
      functionName: "mint",
      args: [to as `0x${string}`, amount],
      chainId: CHAIN_ID,
    });

    await publicClient.waitForTransactionReceipt({ hash });
  };

  return {
    balance,
    totalSupply,
    maxSupply,
    cooldown,
    owner,
    requestToken,
    transfer,
    mint,
    isPending: isWritePending,
  };
}
