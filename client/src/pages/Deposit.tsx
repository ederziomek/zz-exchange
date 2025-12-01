import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ZZLayout from "@/components/ZZLayout";
import { ArrowRight, QrCode, ShieldCheck, UserCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";

const PRESET_AMOUNTS = [30, 50, 100, 250, 500, 1000];

export default function Deposit() {
  const [, setLocation] = useLocation();
  const [amount, setAmount] = useState<string>("");
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  
  // Check if user is linked (mock logic)
  useEffect(() => {
    const isLinked = localStorage.getItem("zz_user_linked");
    if (!isLinked) {
      // Redirect to setup if not linked (simulating first access check)
      // In real app, this check happens on backend based on token/session
      // For mockup, we assume "Setup" page handles the first access
    }
  }, []);

  const handlePresetClick = (value: number) => {
    setAmount(value.toString());
    setSelectedPreset(value);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    setSelectedPreset(null);
  };

  const handleContinue = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    setLocation(`/widget/payment?amount=${amount}`);
  };

  return (
    <ZZLayout 
      title="Depósito Rápido" 
      subtitle="Compre Real Digital com PIX"
    >
      <div className="space-y-6">
        
        {/* User Status (Linked) */}
        <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-xl border border-green-100 dark:border-green-800">
          <div className="flex items-center gap-2">
            <div className="bg-green-100 dark:bg-green-800 p-1.5 rounded-full">
              <UserCheck className="w-4 h-4 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-sm font-medium text-green-800 dark:text-green-200">Conta Vinculada</span>
          </div>
          <span className="text-xs text-muted-foreground">CPF: ***.456.789-**</span>
        </div>

        {/* 1. Seleção de Valor (Destaque Principal) */}
        <div className="space-y-3">
          <Label className="text-sm font-bold text-foreground">Quanto você quer depositar?</Label>
          <div className="grid grid-cols-3 gap-2">
            {PRESET_AMOUNTS.map((val) => (
              <Button
                key={val}
                variant={selectedPreset === val ? "default" : "outline"}
                className={`h-12 text-base font-bold transition-all ${
                  selectedPreset === val 
                    ? "shadow-md shadow-primary/20 scale-[1.02] ring-2 ring-primary ring-offset-2" 
                    : "hover:bg-muted/50 hover:border-primary/30"
                }`}
                onClick={() => handlePresetClick(val)}
              >
                R$ {val}
              </Button>
            ))}
          </div>

          <div className="relative mt-2">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <span className="text-muted-foreground font-bold">R$</span>
            </div>
            <Input
              type="number"
              placeholder="Outro valor..."
              className="pl-10 h-12 text-lg font-medium bg-muted/30 border-border focus:border-primary/50 transition-all"
              value={amount}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {/* Resumo e Ação */}
        <div className="pt-4">
          <Button 
            className="w-full h-14 text-lg font-bold shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all"
            disabled={!amount || parseFloat(amount) <= 0}
            onClick={handleContinue}
          >
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              <span>Pagar R$ {amount ? parseFloat(amount).toFixed(2) : "0,00"}</span>
              <ArrowRight className="w-5 h-5 ml-auto opacity-80" />
            </div>
          </Button>
          
          <p className="text-[10px] text-center text-muted-foreground mt-3 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            Ambiente seguro. 1 Real Digital (RD) = 1 Real (BRL).
          </p>
        </div>

      </div>
    </ZZLayout>
  );
}
