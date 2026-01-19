import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    location: "São Paulo, SP",
    text: "Precisava de dinheiro urgente e consegui resolver em menos de uma hora! Atendimento excelente e muito transparente.",
    rating: 5,
  },
  {
    name: "João Santos",
    location: "Rio de Janeiro, RJ",
    text: "O processo foi muito simples e rápido. Simulei no site e logo recebi o dinheiro na conta. Super recomendo!",
    rating: 5,
  },
  {
    name: "Ana Costa",
    location: "Belo Horizonte, MG",
    text: "Fiquei surpresa com a agilidade! Sem burocracia e com total segurança. Já indiquei para amigos.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-20 bg-secondary/50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Milhares de pessoas já transformaram seu limite em dinheiro com a gente.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <Quote className="w-8 h-8 text-primary/20 mb-3" />

              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="border-t border-border pt-4">
                <div className="font-semibold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
