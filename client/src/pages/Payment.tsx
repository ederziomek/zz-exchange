import { Button } from "@/components/ui/button";
import ZZLayout from "@/components/ZZLayout";
import { CheckCircle2, Copy, Loader2, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function Payment() {
  const [location, setLocation] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const amount = params.get("amount") || "100";
  
  const [status, setStatus] = useState<"waiting" | "paid">("waiting");
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  // Mock PIX code
  const pixCode = "00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-426614174000520400005303986540510.005802BR5913ZZ EXCHANGE6008BRASILIA62070503***63041D3D";

  useEffect(() => {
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
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const copyPix = () => {
    navigator.clipboard.writeText(pixCode);
    toast.success("Código PIX copiado!");
  };

  if (status === "paid") {
    return (
      <ZZLayout title="Sucesso!" subtitle="Depósito confirmado">
        <div className="text-center space-y-6 py-8">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto animate-in zoom-in duration-300">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">
              {parseFloat(amount).toFixed(2)} RD
            </h2>
            <p className="text-muted-foreground">
              Adicionados à sua carteira
            </p>
          </div>

          <div className="bg-muted/30 p-4 rounded-xl border border-border text-sm text-left space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-bold text-green-600">Concluído</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Transação:</span>
              <span className="font-mono text-xs">tx_8f7...2k9</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Carteira:</span>
              <span className="font-mono text-xs">8xzt...9jK2</span>
            </div>
          </div>

          <Button 
            className="w-full h-12 text-base font-medium shadow-lg shadow-primary/20"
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
        <div className="bg-white p-4 rounded-2xl border-2 border-dashed border-primary/20 w-64 h-64 mx-auto flex items-center justify-center relative overflow-hidden group">
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${pixCode}`} 
            alt="QR Code PIX"
            className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
            <Button variant="secondary" size="sm" onClick={copyPix}>
              <Copy className="w-4 h-4 mr-2" /> Copiar
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-primary animate-pulse">
            <Loader2 className="w-4 h-4 animate-spin" />
            Aguardando pagamento...
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground bg-muted/50 py-2 px-4 rounded-full w-fit mx-auto">
            <Timer className="w-3 h-3" />
            Expira em {formatTime(timeLeft)}
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Código Copia e Cola:</p>
            <div className="flex gap-2">
              <input 
                readOnly 
                value={pixCode}
                className="flex-1 bg-muted/30 border border-border rounded-lg px-3 py-2 text-xs font-mono text-muted-foreground truncate focus:outline-none"
              />
              <Button size="icon" variant="outline" className="shrink-0" onClick={copyPix}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <Button 
          variant="ghost" 
          className="text-muted-foreground hover:text-destructive text-sm"
          onClick={() => setLocation("/deposit")}
        >
          Cancelar Transação
        </Button>
      </div>
    </ZZLayout>
  );
}
