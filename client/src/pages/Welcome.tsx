import { Button } from "@/components/ui/button";
import ZZLayout from "@/components/ZZLayout";
import { Wallet, ArrowRight, ShieldCheck } from "lucide-react";
import { useLocation } from "wouter";

export default function Welcome() {
  const [, setLocation] = useLocation();

  return (
    <ZZLayout 
      title="Bem-vindo à ZZ" 
      subtitle="Sua porta de entrada para o Real Digital"
    >
      <div className="space-y-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-800">
          <div className="flex gap-3">
            <div className="bg-blue-100 dark:bg-blue-800 p-2 rounded-lg h-fit">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-foreground mb-1">Carteira Digital</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Para começar, vamos criar uma carteira segura onde seus Reais Digitais serão armazenados.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <span>Você controla suas chaves</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <span>Transações na blockchain Solana</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <span>Segurança de nível bancário</span>
          </div>
        </div>

        <Button 
          className="w-full h-12 text-base font-medium shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
          onClick={() => setLocation("/create-wallet")}
        >
          Criar Minha Carteira
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </ZZLayout>
  );
}
