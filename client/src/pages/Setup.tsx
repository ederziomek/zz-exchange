import PhoneInput from "@/components/PhoneInput";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ZZLayout from "@/components/ZZLayout";
import { ArrowRight, ShieldCheck, User } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Setup() {
  const [, setLocation] = useLocation();
  const params = new URLSearchParams(window.location.search);
  
  // Mock data coming from Casino
  const cpfFromCasino = params.get("cpf") || "";
  const nameFromCasino = params.get("name") || "";

  const [phone, setPhone] = useState("");
  const [cpf, setCpf] = useState(cpfFromCasino);

  const handleContinue = () => {
    if (!phone || !cpf) return;
    // Save setup state (mock) and redirect to deposit
    localStorage.setItem("zz_user_linked", "true");
    setLocation(`/widget/deposit?linked=true`);
  };

  return (
    <ZZLayout 
      title="Vincular Conta" 
      subtitle="Configure sua segurança para depósitos rápidos"
    >
      <div className="space-y-6">
        
        {/* Welcome Message */}
        <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 flex gap-3 items-start">
          <div className="bg-primary/10 p-2 rounded-lg shrink-0">
            <User className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-foreground mb-1">Olá, {nameFromCasino || "Visitante"}!</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Para sua segurança e conformidade (KYC), precisamos confirmar alguns dados apenas neste primeiro acesso.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* CPF Input (Pre-filled or Editable) */}
          <div className="space-y-2">
            <Label className="text-sm font-bold text-foreground">Seu CPF</Label>
            <div className="relative">
              <Input
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                placeholder="000.000.000-00"
                className="h-12 bg-muted/30 border-border font-mono text-base"
                readOnly={!!cpfFromCasino} // Read-only if sent by casino
              />
              {cpfFromCasino && (
                <div className="absolute right-3 top-3 text-green-600">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              )}
            </div>
            {cpfFromCasino && (
              <p className="text-[10px] text-muted-foreground">
                Recebido de forma segura do LuckyBet Casino.
              </p>
            )}
          </div>

          {/* Phone Input */}
          <div className="space-y-2">
            <Label className="text-sm font-bold text-foreground">Seu Celular (para validação)</Label>
            <PhoneInput value={phone} onChange={setPhone} />
            <p className="text-[10px] text-muted-foreground">
              Enviaremos um código SMS para validar este número.
            </p>
          </div>
        </div>

        <Button 
          className="w-full h-12 text-base font-bold shadow-lg shadow-primary/20 mt-4"
          disabled={!phone || !cpf}
          onClick={handleContinue}
        >
          Confirmar e Continuar
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>

        <p className="text-[10px] text-center text-muted-foreground">
          Seus dados são protegidos e usados apenas para conformidade legal.
        </p>
      </div>
    </ZZLayout>
  );
}
