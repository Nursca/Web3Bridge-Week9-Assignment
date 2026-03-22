import { useReadContract, useWriteContract, usePublicClient } from "wagmi";
import { abi } from "../abi";
import { CONTRACT_ADDRESS } from "../constants";

export function useToken(address?: `0x${string}`) {
  const publicClient = usePublicClient();

  const balance = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
  });

  const totalSupply = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "totalSupply",
  });

  const maxSupply = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "MAX_SUPPLY",
  });

  const cooldown = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "getRemainingCooldown",
    args: address ? [address] : undefined,
  });
  
  const owner = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi,
    functionName: "owner",
  });

  const { writeContractAsync, isPending } = useWriteContract();

  const requestToken = async () => {
    if (!publicClient) throw new Error("Public client not found");

    const hash = await writeContractAsync({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi,
      functionName: "requestToken",
    });

    await publicClient.waitForTransactionReceipt({ hash });
  };

  const transfer = async (to: string, amount: bigint) => {
    if (!publicClient) throw new Error("Public client not found");
    
    const hash = await writeContractAsync({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi,
      functionName: "transfer",
      args: [to as `0x${string}`, amount],
    });

    await publicClient.waitForTransactionReceipt({ hash });
  };

  const mint = async (to: string, amount: bigint) => {
    if (!publicClient) throw new Error("Public client not found");

    const hash = await writeContractAsync({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi,
      functionName: "mint",
      args: [to as `0x${string}`, amount],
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
    isPending,
  };
}