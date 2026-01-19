import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { MessageCircle, Info } from "lucide-react";

const Simulator = () => {
  const [value, setValue] = useState(2000);
  const [installments, setInstallments] = useState(10);

  const TAX_RATE = 0.18; // 18% taxa

  const calculation = useMemo(() => {
    const taxAmount = value * TAX_RATE;
    const netValue = value - taxAmount;
    const installmentValue = value / installments;

    return {
      grossValue: value,
      taxAmount,
      netValue,
      installmentValue,
      taxPercentage: TAX_RATE * 100,
    };
  }, [value, installments]);

  const formatCurrency = (val: number) => {
    return val.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const whatsappMessage = encodeURIComponent(
    `Olá! Fiz uma simulação no site:\n\n` +
    `💳 Valor no cartão: ${formatCurrency(calculation.grossValue)}\n` +
    `📊 Taxa: ${calculation.taxPercentage}%\n` +
    `💰 Valor líquido: ${formatCurrency(calculation.netValue)}\n` +
    `📆 Parcelas: ${installments}x de ${formatCurrency(calculation.installmentValue)}\n\n` +
    `Gostaria de prosseguir com a antecipação!`
  );

  const whatsappLink = `https://wa.me/5511999999999?text=${whatsappMessage}`;

  return (
    <section id="simulador" className="py-20 bg-gradient-hero">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Simule agora mesmo
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Veja quanto você pode receber de forma rápida e transparente.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Input side */}
              <div className="p-8 lg:p-10">
                <div className="mb-8">
                  <label className="block text-sm font-medium text-muted-foreground mb-3">
                    Valor disponível no cartão
                  </label>
                  <div className="text-4xl font-display font-bold text-foreground mb-4">
                    {formatCurrency(value)}
                  </div>
                  <Slider
                    value={[value]}
                    onValueChange={(vals) => setValue(vals[0])}
                    min={500}
                    max={10000}
                    step={100}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>R$ 500</span>
                    <span>R$ 10.000</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-3">
                    Número de parcelas
                  </label>
                  <div className="text-4xl font-display font-bold text-foreground mb-4">
                    {installments}x
                  </div>
                  <Slider
                    value={[installments]}
                    onValueChange={(vals) => setInstallments(vals[0])}
                    min={2}
                    max={12}
                    step={1}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>2x</span>
                    <span>12x</span>
                  </div>
                </div>
              </div>

              {/* Result side */}
              <div className="bg-secondary/50 p-8 lg:p-10">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                  Resultado da simulação
                </h3>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Valor bruto</span>
                    <span className="font-semibold text-foreground">{formatCurrency(calculation.grossValue)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Taxa ({calculation.taxPercentage}%)</span>
                    <span className="font-semibold text-destructive">- {formatCurrency(calculation.taxAmount)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Parcelas no cartão</span>
                    <span className="font-semibold text-foreground">{installments}x de {formatCurrency(calculation.installmentValue)}</span>
                  </div>
                  <div className="flex justify-between items-center py-4 bg-accent/10 rounded-xl px-4 -mx-4">
                    <span className="font-semibold text-foreground">Você recebe</span>
                    <span className="text-2xl font-display font-bold text-emerald-600">{formatCurrency(calculation.netValue)}</span>
                  </div>
                </div>

                <Button variant="whatsapp" size="xl" className="w-full" asChild>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-5 h-5" />
                    Continuar no WhatsApp
                  </a>
                </Button>

                <div className="flex items-start gap-2 mt-4 text-xs text-muted-foreground">
                  <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    Esta simulação não garante aprovação. Valores sujeitos a análise.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Simulator;
