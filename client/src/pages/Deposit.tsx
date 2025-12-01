import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ZZLayout from "@/components/ZZLayout";
import { ArrowRight, QrCode, ShieldCheck, Smartphone } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const PRESET_AMOUNTS = [30, 50, 100, 250, 500, 1000];

export default function Deposit() {
  const [, setLocation] = useLocation();
  const [amount, setAmount] = useState<string>("");
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [identifier, setIdentifier] = useState(""); // Email ou Telefone

  const handlePresetClick = (value: number) => {
    setAmount(value.toString());
    setSelectedPreset(value);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    setSelectedPreset(null);
  };

  const handleContinue = () => {
    if (!amount || parseFloat(amount) <= 0 || !identifier) return;
    // Pass identifier to payment page to simulate account creation/linking
    setLocation(`/payment?amount=${amount}&id=${encodeURIComponent(identifier)}`);
  };

  return (
    <ZZLayout 
      title="Depósito Rápido" 
      subtitle="Compre Real Digital com PIX"
    >
      <div className="space-y-6">
        
        {/* 1. Seleção de Valor (Destaque Principal) */}
        <div className="space-y-3">
          <Label className="text-sm font-bold text-foreground">1. Quanto você quer depositar?</Label>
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

        {/* 2. Identificação (Criação de Conta Implícita) */}
        <div className="space-y-3 pt-2">
          <Label className="text-sm font-bold text-foreground">2. Sua chave de acesso</Label>
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Smartphone className="w-4 h-4 text-muted-foreground" />
            </div>
            <Input
              type="text"
              placeholder="Seu celular ou e-mail"
              className="pl-10 h-12 text-base bg-muted/30 border-border focus:border-primary/50 transition-all"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed flex gap-2 items-start">
            <ShieldCheck className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
            <span>
              Usaremos este dado para criar ou acessar sua carteira segura automaticamente. 
              Você poderá recuperar seu saldo usando este contato.
            </span>
          </p>
        </div>

        {/* Resumo e Ação */}
        <div className="pt-2">
          <Button 
            className="w-full h-14 text-lg font-bold shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all"
            disabled={!amount || parseFloat(amount) <= 0 || !identifier}
            onClick={handleContinue}
          >
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              <span>Pagar R$ {amount ? parseFloat(amount).toFixed(2) : "0,00"}</span>
              <ArrowRight className="w-5 h-5 ml-auto opacity-80" />
            </div>
          </Button>
          
          <p className="text-[10px] text-center text-muted-foreground mt-3">
            Ao continuar, você concorda com os Termos de Uso da ZZ Exchange.
            <br/>1 Real Digital (RD) = 1 Real (BRL).
          </p>
        </div>

      </div>
    </ZZLayout>
  );
}
