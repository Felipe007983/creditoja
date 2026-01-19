import { MessageCircle, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">C</span>
              </div>
              <span className="font-display font-bold text-xl">CréditoJá</span>
            </div>
            <p className="text-background/70 mb-6 max-w-sm">
              Antecipação de crédito com cartão de forma simples, rápida e segura. 
              Transforme seu limite em dinheiro na hora.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="mailto:contato@creditoja.com.br"
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Úteis</h4>
            <ul className="space-y-3 text-background/70">
              <li>
                <a href="#beneficios" className="hover:text-background transition-colors">
                  Benefícios
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-background transition-colors">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-background transition-colors">
                  Simulador
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-background transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-background/70">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Aviso Legal
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal notice */}
        <div className="border-t border-background/10 pt-8 mb-8">
          <div className="bg-background/5 rounded-xl p-4 text-sm text-background/60">
            <p className="mb-2">
              <strong>Aviso Importante:</strong> Esta simulação não garante aprovação. Os valores apresentados são estimativas e estão sujeitos a análise de crédito.
            </p>
            <p>
              CréditoJá não é uma instituição financeira. Atuamos como intermediadores na antecipação de crédito com cartão. Todas as operações estão sujeitas aos termos e condições estabelecidos em contrato.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-background/50">
          <p>© {currentYear} CréditoJá. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">CNPJ: XX.XXX.XXX/0001-XX</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
