import { useState } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { formatUnits, parseUnits } from "viem";
import toast from "react-hot-toast";
import { useToken } from "./hooks/useToken";
import { useCountdown } from "./hooks/useCountdown";
import { formatTime } from "./utils/formatTime";

function App() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const {
    balance,
    totalSupply,
    maxSupply,
    cooldown,
    owner,
    requestToken,
    transfer,
    mint,
    isPending,
  } = useToken(address);

  const isOwner = address === owner.data;

 
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");


  const [mintRecipient, setMintRecipient] = useState("");
  const [mintAmount, setMintAmount] = useState("");

  const remainingCooldown = useCountdown(Number(cooldown.data || 0));

  const handleClaim = async () => {
    const id = toast.loading("Claiming..");
    try {
      await requestToken();
      toast.success("Tokens claimed", { id });
    } catch (error) {
      toast.error("Claim Failed", { id });
    }
  };

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = toast.loading("Sending..");
    try {
      await transfer(recipient, parseUnits(amount, 18));
      toast.success("Sent!", { id });
    } catch (error) {
      toast.error("Transfer Failed", { id });
    }
  };

  const handleMint = async () => {
    const id = toast.loading("Minting...");
    try {
      await mint(mintRecipient, parseUnits(mintAmount, 18));
      toast.success("Minted!", { id });
    } catch (error) {
      toast.error("Mint Failed", { id });
    }
  };

  const formattedBalance = balance.data ? Number(formatUnits(balance.data as bigint, 18)).toFixed(2) : "0";

  return (
    <div className="bg-surface text-on-surface selection:bg-primary selection:text-on-primary min-h-screen">
      
      <header className="bg-[#0b1326]/70 backdrop-blur-3xl docked full-width top-0 sticky z-50 shadow-[0_20px_40px_rgba(6,14,32,0.4)]">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-black tracking-tighter text-[#dae2fd] bg-gradient-to-r from-[#c0c1ff] to-[#8083ff] bg-clip-text text-transparent">Token Faucet</span>
            <nav className="hidden md:flex gap-6 items-center">
              <a className="text-[#c0c1ff] border-b-2 border-[#c0c1ff] pb-1 font-bold text-sm tracking-tight" href="#">Dashboard</a>
              <a className="text-[#dae2fd]/60 hover:text-[#dae2fd] transition-colors text-sm tracking-tight" href="#">History</a>
              <a className="text-[#dae2fd]/60 hover:text-[#dae2fd] transition-colors text-sm tracking-tight" href="#">Admin</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {isConnected ? (
              <>
                <div className="hidden sm:flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-full border border-outline-variant/15">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span className="font-mono text-xs text-on-surface-variant">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </span>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-surface-container-highest text-on-surface px-5 py-2 rounded-xl text-sm font-bold scale-95 active:scale-90 transition-transform hover:shadow-lg"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2 rounded-xl text-sm font-bold scale-95 active:scale-90 transition-transform hover:shadow-lg hover:shadow-primary/20"
              >
                Connect Wallet
              </button>
            )}
            <span className="material-symbols-outlined text-[#c0c1ff] cursor-pointer hover:bg-[#31394d] p-2 rounded-full transition-all duration-300">settings</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12 space-y-12">
        
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 relative overflow-hidden bg-surface-container rounded-3xl p-10 flex flex-col justify-between min-h-[320px]">
            
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px]"></div>
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-tertiary-container/10 rounded-full blur-[80px]"></div>
            <div>
              <span className="label-sm uppercase tracking-widest text-on-surface-variant opacity-60 font-medium text-[10px]">Current Balance</span>
              <h1 className="text-7xl font-black tracking-tighter mt-2 text-on-surface flex items-baseline gap-3">
                {formattedBalance} <span className="text-2xl font-bold text-primary opacity-80">NFT</span>
              </h1>
            </div>
            <div className="grid grid-cols-2 gap-12 mt-8 pt-8 border-t border-outline-variant/10">
              <div>
                <span className="label-sm uppercase tracking-widest text-on-surface-variant opacity-60 font-medium text-[10px]">Total Supply</span>
                <p className="text-2xl font-bold text-on-surface mt-1">Total: {Number(totalSupply.data || 0)}</p>
              </div>
              <div>
                <span className="label-sm uppercase tracking-widest text-on-surface-variant opacity-60 font-medium text-[10px]">Max Capacity</span>
                <p className="text-2xl font-bold text-on-surface mt-1">Max: {Number(maxSupply.data || 0)}</p>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-high rounded-3xl p-8 flex flex-col justify-between border border-outline-variant/5">
            <div className="flex justify-between items-start">
              <div>
                <span className="label-sm uppercase tracking-widest text-on-surface-variant opacity-60 font-medium text-[10px]">Vault Status</span>
                <h3 className="text-xl font-bold mt-1">Active Node</h3>
              </div>
              <span className="material-symbols-outlined text-primary text-3xl">water_drop</span>
            </div>
            <div className="space-y-4">
              <div className="bg-surface-container-lowest rounded-2xl p-4 flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">Network Status</span>
                <span className="text-sm font-bold text-primary">Operational</span>
              </div>
              <div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[20%]"></div>
              </div>
            </div>
            <button className="w-full bg-surface-bright hover:bg-surface-container-highest transition-colors py-3 rounded-xl font-bold text-sm text-primary flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
              View Portfolio
            </button>
          </div>
        </section>

        
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-surface-container rounded-3xl p-8 flex flex-col gap-6 relative group overflow-hidden">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">opacity</span>
              </div>
              <div>
                <h2 className="text-xl font-bold">Claim Tokens</h2>
                <p className="text-xs text-on-surface-variant">Get free tokens every 24 hours</p>
              </div>
            </div>
            <div className="flex-grow flex flex-col justify-center py-4">
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Request 50 NFT to your connected wallet.
              </p>
            </div>
            <div className="space-y-4">
              {remainingCooldown > 0 ? (
                <div className="w-full bg-surface-container-low border border-outline-variant/10 py-4 rounded-2xl flex flex-col items-center justify-center">
                  <span className="text-xs font-medium uppercase tracking-widest text-on-surface-variant">Next claim available in</span>
                  <span className="text-lg font-mono font-bold text-error">{formatTime(remainingCooldown)}</span>
                </div>
              ) : (
                <button
                  disabled={!isConnected || isPending}
                  onClick={handleClaim}
                  className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 rounded-2xl font-bold text-base shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? "Claiming..." : "Claim 50.00 NFT"}
                </button>
              )}
            </div>
          </div>

          
          <div className="bg-surface-container rounded-3xl p-8 flex flex-col gap-6 border border-outline-variant/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-tertiary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-tertiary">send</span>
              </div>
              <div>
                <h2 className="text-xl font-bold">Transfer</h2>
                <p className="text-xs text-on-surface-variant">Send tokens to another address</p>
              </div>
            </div>
            <form className="space-y-5" onSubmit={handleTransfer}>
              <div className="space-y-2">
                <label className="label-sm uppercase tracking-widest text-on-surface-variant opacity-60 font-medium text-[10px] ml-1">Recipient Address</label>
                <div className="relative">
                  <input
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full bg-surface-container-lowest border-none focus:ring-1 focus:ring-primary rounded-2xl py-3.5 px-5 text-sm placeholder:opacity-30 text-on-surface"
                    placeholder="0x..."
                    type="text"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="label-sm uppercase tracking-widest text-on-surface-variant opacity-60 font-medium text-[10px] ml-1">Amount (NFT)</label>
                <div className="relative">
                  <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-surface-container-lowest border-none focus:ring-1 focus:ring-primary rounded-2xl py-3.5 px-5 text-sm placeholder:opacity-30 text-on-surface"
                    placeholder="0.00"
                    type="number"
                  />
                  <button
                    type="button"
                    onClick={() => balance.data && setAmount(formatUnits(balance.data as bigint, 18))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase text-primary tracking-widest hover:text-white transition-colors"
                  >
                    Max
                  </button>
                </div>
              </div>
              <button
                disabled={!isConnected || isPending}
                className="w-full bg-surface-container-highest hover:bg-surface-bright text-on-surface py-4 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isPending ? "Processing..." : "Send Tokens"}
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </form>
          </div>
        </section>

        
        <section className="bg-surface-container-low rounded-3xl p-10 border border-primary/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 px-6 py-2 bg-primary/20 rounded-bl-3xl">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Privileged Access</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">gavel</span>
                <h2 className="text-2xl font-black tracking-tight">Owner Mint</h2>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Authorized minting functionality for the Nursca Faucet. This action increases the global total supply. Transaction logs will be permanent and public.
              </p>
            </div>
            <div className="flex-grow max-w-sm flex flex-col gap-4">
              <div className="space-y-2">
                <input
                  value={mintRecipient}
                  onChange={(e) => setMintRecipient(e.target.value)}
                  placeholder="Recipient Address"
                  className="w-full bg-surface-container-lowest border border-outline-variant/10 rounded-xl py-2 px-4 text-sm text-on-surface"
                />
                <input
                  value={mintAmount}
                  onChange={(e) => setMintAmount(e.target.value)}
                  placeholder="Quantity (NFT)"
                  type="number"
                  className="w-full bg-surface-container-lowest border border-outline-variant/10 rounded-xl py-2 px-4 text-sm text-on-surface"
                />
              </div>
              <button
                onClick={handleMint}
                disabled={!isOwner || !isConnected || isPending}
                className="w-full py-4 bg-primary text-on-primary font-black rounded-2xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span className="material-symbols-outlined">add_circle</span>
                MINT ASSETS
              </button>
            </div>
          </div>
        </section>
      </main>

      
      <footer className="bg-[#0b1326] w-full py-12 border-t border-[#dae2fd]/15">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-['Inter'] text-[10px] uppercase tracking-widest text-[#dae2fd]/40">© 2024 Token Faucet. The Nursca Faucet.</span>
          <div className="flex gap-8">
            <a className="font-['Inter'] text-[10px] uppercase tracking-widest text-[#dae2fd]/40 hover:text-[#dae2fd] transition-all opacity-80 hover:opacity-100" href="#">Documentation</a>
            <a className="font-['Inter'] text-[10px] uppercase tracking-widest text-[#dae2fd]/40 hover:text-[#dae2fd] transition-all opacity-80 hover:opacity-100" href="#">Terms</a>
            <a className="font-['Inter'] text-[10px] uppercase tracking-widest text-[#dae2fd]/40 hover:text-[#dae2fd] transition-all opacity-80 hover:opacity-100" href="#">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
