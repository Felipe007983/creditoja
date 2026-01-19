import { Calculator, Send, Banknote, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Calculator,
    number: "01",
    title: "Simule",
    description: "Informe o valor disponível no seu cartão e veja quanto você pode receber.",
  },
  {
    icon: Send,
    number: "02",
    title: "Envie os dados",
    description: "Fale conosco pelo WhatsApp e envie as informações necessárias.",
  },
  {
    icon: Banknote,
    number: "03",
    title: "Receba o dinheiro",
    description: "Após a aprovação, o valor é depositado diretamente na sua conta.",
  },
];

const HowItWorks = () => {
  return (
    <section id="como-funciona" className="py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Como funciona?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Em apenas 3 passos simples você transforma seu limite em dinheiro.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line - desktop only */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />

          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-card rounded-2xl p-8 shadow-card hover:shadow-lg transition-all duration-300 text-center relative z-10">
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-hero text-primary-foreground font-bold text-sm px-4 py-1 rounded-full">
                  Passo {step.number}
                </div>

                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 mt-4">
                  <step.icon className="w-10 h-10 text-primary" />
                </div>

                <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>

              {/* Arrow between steps - mobile only */}
              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center my-4">
                  <ArrowRight className="w-6 h-6 text-primary rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
