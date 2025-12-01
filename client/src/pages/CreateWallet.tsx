import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import ZZLayout from "@/components/ZZLayout";
import { Copy, Eye, EyeOff, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function CreateWallet() {
  const [, setLocation] = useLocation();
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  // Mock data
  const walletAddress = "8xzt3...9jK2p";
  const fullAddress = "8xzt3M9jK2pL5nQ4vR7sT1wX6yZ0aB3cE2dF5gH8";
  const privateKey = "5J9...kL2";
  const fullPrivateKey = "5J9mN2oP3qR4sT5uV6wX7yZ8aB9cD0eF1gH2iJ3kL4mN5oP6qR7sT8uV9wX0yZ1";

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copiada com sucesso!`);
  };

  return (
    <ZZLayout 
      title="Sua Nova Carteira" 
      subtitle="Guarde estas informações com segurança"
    >
      <div className="space-y-6">
        {/* Warning Box */}
        <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl border border-amber-100 dark:border-amber-800 flex gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
            <span className="font-bold block mb-1">Atenção Extrema:</span>
            Nós não guardamos sua chave privada. Se você perdê-la, perderá acesso aos seus fundos para sempre.
          </div>
        </div>

        {/* Public Key */}
        <div className="space-y-2">
          <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Endereço Público (Para receber)</Label>
          <div className="bg-muted/50 p-3 rounded-xl border border-border flex items-center justify-between group hover:border-primary/50 transition-colors">
            <code className="text-sm font-mono text-foreground truncate mr-2">
              {fullAddress}
            </code>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-muted-foreground hover:text-primary"
              onClick={() => copyToClipboard(fullAddress, "Endereço")}
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Private Key */}
        <div className="space-y-2">
          <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Chave Privada (Segredo)</Label>
          <div className="bg-muted/50 p-3 rounded-xl border border-border flex items-center justify-between group hover:border-destructive/50 transition-colors relative overflow-hidden">
            <code className="text-sm font-mono text-foreground truncate mr-2 filter">
              {showPrivateKey ? fullPrivateKey : "••••••••••••••••••••••••••••••••"}
            </code>
            <div className="flex gap-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 text-muted-foreground hover:text-primary"
                onClick={() => setShowPrivateKey(!showPrivateKey)}
              >
                {showPrivateKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 text-muted-foreground hover:text-primary"
                onClick={() => copyToClipboard(fullPrivateKey, "Chave Privada")}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Confirmation */}
        <div className="flex items-start space-x-3 pt-2">
          <Checkbox 
            id="terms" 
            checked={confirmed}
            onCheckedChange={(c) => setConfirmed(c as boolean)}
            className="mt-1"
          />
          <div className="grid gap-1.5 leading-none">
            <label
              htmlFor="terms"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Eu salvei minha chave privada
            </label>
            <p className="text-xs text-muted-foreground">
              Entendo que a ZZ Exchange não pode recuperar minha conta.
            </p>
          </div>
        </div>

        <Button 
          className="w-full h-12 text-base font-medium"
          disabled={!confirmed}
          onClick={() => setLocation("/deposit")}
        >
          {confirmed ? (
            <span className="flex items-center gap-2">
              Continuar <CheckCircle2 className="w-4 h-4" />
            </span>
          ) : (
            "Confirme para continuar"
          )}
        </Button>
      </div>
    </ZZLayout>
  );
}
