import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe2, Lock, ShieldCheck, Wallet } from "lucide-react";
import { useLocation } from "wouter";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Navbar */}
      <nav className="border-b border-border/40 backdrop-blur-md fixed w-full z-50 bg-background/80">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg shadow-primary/20">
              Z
            </div>
            <span className="font-bold text-xl tracking-tight">ZZ Exchange</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Como funciona</a>
            <a href="#security" className="hover:text-primary transition-colors">Segurança</a>
            <a href="#developers" className="hover:text-primary transition-colors">Para Empresas</a>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => setLocation("/app/login")}>Entrar</Button>
            <Button onClick={() => setLocation("/app/register")} className="shadow-lg shadow-primary/20">
              Criar Conta
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider border border-primary/20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Globe2 className="w-3 h-3" />
            A moeda digital do Brasil
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            O Real Digital <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
              Descentralizado e Seguro
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A ponte definitiva entre o PIX e a Blockchain. Compre, guarde e use Real Digital (RD) em milhares de serviços online com segurança total.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-lg shadow-xl shadow-primary/20 w-full sm:w-auto" onClick={() => setLocation("/app/register")}>
              Começar Agora
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto">
              Ler Whitepaper
            </Button>
          </div>

          <div className="pt-12 flex items-center justify-center gap-8 text-muted-foreground/50 grayscale opacity-70">
            {/* Mock Logos */}
            <div className="font-bold text-xl">SOLANA</div>
            <div className="font-bold text-xl">PIX</div>
            <div className="font-bold text-xl">METAMASK</div>
            <div className="font-bold text-xl">TRUST</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-green-500" />}
              title="Lastro 1:1 Garantido"
              description="Cada Real Digital emitido possui 1 Real (BRL) reservado em conta auditada. Segurança e transparência total."
            />
            <FeatureCard 
              icon={<Wallet className="w-8 h-8 text-blue-500" />}
              title="Sua Carteira, Suas Regras"
              description="Compatível com MetaMask, Trust Wallet e Phantom. Você tem a custódia real dos seus ativos."
            />
            <FeatureCard 
              icon={<Lock className="w-8 h-8 text-purple-500" />}
              title="Privacidade em Primeiro Lugar"
              description="Seus dados são protegidos com criptografia de ponta a ponta e compliance rigoroso com a LGPD."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-background">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; 2025 ZZ Exchange. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-foreground">Termos de Uso</a>
            <a href="#" className="hover:text-foreground">Privacidade</a>
            <a href="#" className="hover:text-foreground">Compliance</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-background p-8 rounded-3xl border border-border shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
      <div className="mb-6 bg-muted/50 w-16 h-16 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
