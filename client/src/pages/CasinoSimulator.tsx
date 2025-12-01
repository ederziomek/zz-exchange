import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Wallet, Coins, User, LogOut, PlayCircle, Trophy, History } from "lucide-react";
import { useState, useEffect } from "react";

export default function CasinoSimulator() {
  const [balance, setBalance] = useState(0);
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [iframeUrl, setIframeUrl] = useState("");

  // Listen for messages from iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'DEPOSIT_COMPLETE') {
        const amount = parseFloat(event.data.amount);
        setBalance(prev => prev + amount);
        setIsDepositOpen(false);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const openDeposit = () => {
    // In real app, this would be the actual URL of the deployed exchange
    // For mockup, we use the current origin but route to /deposit or /setup based on mock state
    const baseUrl = window.location.origin;
    
    // Simulate check if user is already linked (in real app, this is backend logic)
    const isLinked = localStorage.getItem("zz_user_linked");
    
    if (isLinked) {
      setIframeUrl(`${baseUrl}/widget/deposit`);
    } else {
      // Simulate sending KYC data from casino
      const mockCpf = "123.456.789-00";
      const mockName = "João da Silva";
      setIframeUrl(`${baseUrl}/widget/setup?cpf=${mockCpf}&name=${encodeURIComponent(mockName)}`);
    }
    
    setIsDepositOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white font-sans">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-[#1E293B]/50 backdrop-blur-md sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-lg">
              777
            </div>
            <span className="font-bold text-xl tracking-tight">LuckyBet</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
              <a href="#" className="hover:text-white transition-colors">Slots</a>
              <a href="#" className="hover:text-white transition-colors">Live Casino</a>
              <a href="#" className="hover:text-white transition-colors">Sports</a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#0F172A] border border-white/10 rounded-full px-4 py-1.5 flex items-center gap-2">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="font-mono font-bold">{balance.toFixed(2)} RD</span>
            </div>
            
            <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={openDeposit}
                  className="bg-green-500 hover:bg-green-600 text-white font-bold shadow-lg shadow-green-500/20"
                >
                  Depositar
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md p-0 border-none bg-transparent shadow-2xl overflow-hidden h-[600px]">
                <iframe 
                  src={iframeUrl}
                  className="w-full h-full bg-white rounded-3xl"
                  title="ZZ Exchange Deposit"
                />
              </DialogContent>
            </Dialog>

            <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center border border-white/10">
              <User className="w-4 h-4" />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-3xl p-8 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Jogue com <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Real Digital</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Depósitos instantâneos via PIX, saques automáticos e segurança total na blockchain. A nova era dos jogos online chegou.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-white text-purple-900 hover:bg-slate-100 font-bold">
                <PlayCircle className="w-5 h-5 mr-2" />
                Jogar Agora
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-white">
                <Trophy className="w-5 h-5 mr-2" />
                Ver Promoções
              </Button>
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[3/4] bg-slate-800/50 rounded-2xl border border-white/5 hover:border-purple-500/50 transition-all group cursor-pointer relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4">
                <p className="font-bold text-lg">Game Title {i}</p>
                <p className="text-xs text-slate-400">Provider Name</p>
              </div>
              <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Recent Wins */}
        <div className="bg-slate-800/30 rounded-2xl p-6 border border-white/5">
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5 text-yellow-400" />
            <h3 className="font-bold text-lg">Últimos Vencedores</h3>
          </div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-xs font-bold text-black">
                    U{i}
                  </div>
                  <span className="text-sm font-medium text-slate-300">User_{9000+i}</span>
                </div>
                <span className="font-mono font-bold text-green-400">+ {(Math.random() * 1000).toFixed(2)} RD</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
