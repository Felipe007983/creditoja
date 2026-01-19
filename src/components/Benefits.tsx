import { Shield, Zap, Clock, FileCheck, CreditCard, Lock } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Sem consulta SPC/Serasa",
    description: "Sua análise é feita sem consultar órgãos de proteção ao crédito.",
  },
  {
    icon: Zap,
    title: "Dinheiro rápido",
    description: "Receba o valor na sua conta em poucos minutos após a aprovação.",
  },
  {
    icon: Clock,
    title: "Processo 100% online",
    description: "Faça tudo pelo celular, sem precisar ir a nenhum lugar.",
  },
  {
    icon: FileCheck,
    title: "Sem burocracia",
    description: "Documentação simples e aprovação facilitada.",
  },
  {
    icon: CreditCard,
    title: "Parcele no cartão",
    description: "Escolha em quantas vezes quer parcelar no seu cartão de crédito.",
  },
  {
    icon: Lock,
    title: "Segurança garantida",
    description: "Seus dados são protegidos com criptografia de ponta.",
  },
];

const Benefits = () => {
  return (
    <section id="beneficios" className="py-20 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Por que escolher a <span className="text-primary">CréditoJá</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos a melhor experiência em antecipação de crédito do mercado.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
