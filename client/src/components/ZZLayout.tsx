import { ReactNode } from "react";

interface ZZLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function ZZLayout({ children, title, subtitle }: ZZLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-card rounded-3xl shadow-xl border border-border overflow-hidden">
        {/* Header */}
        <div className="bg-primary/5 p-6 text-center border-b border-border/50">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-primary-foreground font-bold text-2xl">ZZ</span>
            </div>
          </div>
          {title && (
            <h1 className="text-2xl font-bold text-foreground mb-1 tracking-tight">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-muted-foreground text-sm font-medium">
              {subtitle}
            </p>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {children}
        </div>

        {/* Footer */}
        <div className="bg-muted/30 p-4 text-center border-t border-border/50">
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Ambiente Seguro • ZZ Exchange
          </p>
        </div>
      </div>
    </div>
  );
}
