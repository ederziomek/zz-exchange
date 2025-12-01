import { Button } from "@/components/ui/button";
import ZZLayout from "@/components/ZZLayout";
import { CheckCircle2, Copy, Loader2, Timer, Smartphone, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function Payment() {
  const [location, setLocation] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const amount = params.get("amount") || "100";
  const identifier = params.get("id") || "user@example.com";
  
  const [status, setStatus] = useState<"creating_account" | "waiting" | "paid">("creating_account");
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  // Mock PIX code
  const pixCode = "00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-426614174000520400005303986540510.005802BR5913ZZ EXCHANGE6008BRASILIA62070503***63041D3D";

  useEffect(() => {
    // Simulate account check/creation
    const accountSimulator = setTimeout(() => {
      setStatus("waiting");
      toast.success("Conta verificada com sucesso!");
    }, 1500);

    return () => clearTimeout(accountSimulator);
  }, []);

  useEffect(() => {
    if (status !== "waiting") return;

    // Timer countdown
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    // Mock payment confirmation after 5 seconds
    const paymentSimulator = setTimeout(() => {
      setStatus("paid");
      toast.success("Pagamento confirmado!");
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(paymentSimulator);
    };
  }, [status]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const copyPix = () => {
    navigator.clipboard.writeText(pixCode);
    toast.success("Código PIX copiado!");
  };

  if (status === "creating_account") {
    return (
      <ZZLayout title="Preparando..." subtitle="Configurando sua transação">
        <div className="py-12 text-center space-y-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
          <p className="text-muted-foreground">
            Verificando conta para <span className="font-bold text-foreground">{identifier}</span>...
          </p>
        </div>
      </ZZLayout>
    );
  }

  if (status === "paid") {
    return (
      <ZZLayout title="Sucesso!" subtitle="Depósito confirmado">
        <div className="text-center space-y-6 py-4">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto animate-in zoom-in duration-300">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          
          <div className="space-y-1">
            <h2 className="text-3xl font-bold text-foreground tracking-tight">
              {parseFloat(amount).toFixed(2)} RD
            </h2>
            <p className="text-muted-foreground font-medium">
              Adicionados à sua conta
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-2xl border border-border text-sm text-left space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-2">
                <Smartphone className="w-4 h-4" /> Conta:
              </span>
              <span className="font-bold text-foreground">{identifier}</span>
            </div>
            <div className="h-px bg-border/50" />
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-2">
                <Wallet className="w-4 h-4" /> Carteira:
              </span>
              <span className="font-mono text-xs bg-muted px-2 py-1 rounded">8xzt...9jK2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full text-xs">Concluído</span>
            </div>
          </div>

          <Button 
            className="w-full h-12 text-base font-bold shadow-lg shadow-primary/20"
            onClick={() => window.parent.postMessage({ type: 'DEPOSIT_COMPLETE', amount }, '*')}
          >
            Voltar ao Casino
          </Button>
        </div>
      </ZZLayout>
    );
  }

  return (
    <ZZLayout title="Pagamento PIX" subtitle={`Valor: R$ ${parseFloat(amount).toFixed(2)}`}>
      <div className="space-y-6 text-center">
        {/* QR Code Placeholder */}
        <div className="bg-white p-4 rounded-2xl border-2 border-dashed border-primary/20 w-64 h-64 mx-auto flex items-center justify-center relative overflow-hidden group shadow-sm">
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${pixCode}`} 
            alt="QR Code PIX"
            className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
            <Button variant="secondary" size="sm" onClick={copyPix} className="font-bold shadow-sm">
              <Copy className="w-4 h-4 mr-2" /> Copiar Código
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-sm font-bold text-primary animate-pulse">
            <Loader2 className="w-4 h-4 animate-spin" />
            Aguardando pagamento...
          </div>

          <div className="flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground bg-muted/50 py-2 px-4 rounded-full w-fit mx-auto border border-border/50">
            <Timer className="w-3.5 h-3.5" />
            Expira em {formatTime(timeLeft)}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Código Copia e Cola</p>
            <div className="flex gap-2">
              <input 
                readOnly 
                value={pixCode}
                className="flex-1 bg-muted/30 border border-border rounded-xl px-3 py-2 text-xs font-mono text-muted-foreground truncate focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <Button size="icon" variant="outline" className="shrink-0 rounded-xl" onClick={copyPix}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <Button 
          variant="ghost" 
          className="text-muted-foreground hover:text-destructive text-sm hover:bg-destructive/5"
          onClick={() => setLocation("/deposit")}
        >
          Cancelar Transação
        </Button>
      </div>
    </ZZLayout>
  );
}
