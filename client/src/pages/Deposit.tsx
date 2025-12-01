import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ZZLayout from "@/components/ZZLayout";
import { ArrowRight, QrCode, Wallet } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const PRESET_AMOUNTS = [30, 50, 100, 250, 500, 1000, 2500, 5000, 10000];

export default function Deposit() {
  const [, setLocation] = useLocation();
  const [amount, setAmount] = useState<string>("");
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);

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
    setLocation(`/payment?amount=${amount}`);
  };

  return (
    <ZZLayout 
      title="Comprar Real Digital" 
      subtitle="1 RD = 1 BRL (Lastro Garantido)"
    >
      <div className="space-y-6">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-4 rounded-2xl border border-primary/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-background p-2 rounded-xl shadow-sm">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Saldo Atual</p>
              <p className="text-lg font-bold text-foreground">0,00 RD</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground font-medium">Carteira</p>
            <p className="text-xs font-mono text-foreground/70">8xzt...9jK2</p>
          </div>
        </div>

        {/* Amount Selection */}
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {PRESET_AMOUNTS.map((val) => (
              <Button
                key={val}
                variant={selectedPreset === val ? "default" : "outline"}
                className={`h-10 text-sm font-medium transition-all ${
                  selectedPreset === val 
                    ? "shadow-md shadow-primary/20 scale-[1.02]" 
                    : "hover:bg-muted/50 hover:border-primary/30"
                }`}
                onClick={() => handlePresetClick(val)}
              >
                R$ {val}
              </Button>
            ))}
          </div>

          <div className="relative">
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

        {/* Summary */}
        {amount && parseFloat(amount) > 0 && (
          <div className="bg-muted/30 p-4 rounded-xl border border-border space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Você paga (PIX):</span>
              <span className="font-bold">R$ {parseFloat(amount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Você recebe:</span>
              <span className="font-bold text-primary">{parseFloat(amount).toFixed(2)} RD</span>
            </div>
            <div className="h-px bg-border/50 my-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Taxa de serviço:</span>
              <span>R$ 0,00 (Grátis)</span>
            </div>
          </div>
        )}

        <Button 
          className="w-full h-12 text-base font-medium shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
          disabled={!amount || parseFloat(amount) <= 0}
          onClick={handleContinue}
        >
          <QrCode className="w-4 h-4 mr-2" />
          Gerar PIX
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </ZZLayout>
  );
}
