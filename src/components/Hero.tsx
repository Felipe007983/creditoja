import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Shield, Clock, Sparkles } from "lucide-react";

const Hero = () => {
  const whatsappLink = "https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20fazer%20uma%20simulação%20de%20antecipação%20de%20crédito";

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-hero opacity-5" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              100% Online e Seguro
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Transforme o limite do seu cartão em{" "}
              <span className="text-primary">dinheiro na hora</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Antecipação de crédito simples, rápida e sem burocracia.
              Receba o valor na sua conta em minutos.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button variant="hero" size="xl" asChild>
                <a href="#simulador">
                  Simular Agora
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="whatsapp" size="xl" asChild>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-600" />
                Sem consulta SPC/Serasa
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-600" />
                Dinheiro em minutos
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative hidden lg:block">
            <div className="relative animate-float">
              {/* Card mockup */}
              <div className="w-80 h-48 bg-gradient-hero rounded-2xl shadow-2xl p-6 mx-auto transform rotate-6">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-10 bg-primary-foreground/20 rounded-md" />
                  <div className="text-primary-foreground/60 text-xs">CRÉDITO</div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-primary-foreground/20 rounded w-3/4" />
                  <div className="h-2 bg-primary-foreground/20 rounded w-1/2" />
                </div>
                <div className="absolute bottom-6 right-6">
                  <div className="text-primary-foreground font-bold text-lg">•••• 4589</div>
                </div>
              </div>

              {/* Money floating */}
              <div className="absolute -bottom-4 -left-8 bg-card shadow-card rounded-2xl p-4 animate-pulse-soft">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-accent rounded-full flex items-center justify-center">
                    <span className="text-accent-foreground font-bold">R$</span>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Valor disponível</div>
                    <div className="font-bold text-foreground">R$ 5.000,00</div>
                  </div>
                </div>
              </div>

              {/* Approval badge */}
              <div className="absolute -top-4 -right-4 bg-card shadow-card rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-sm font-medium text-foreground">Aprovação Rápida</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
