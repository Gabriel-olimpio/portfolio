export interface Projeto {
  slug: string;
  titulo: string;
  grupo: "destaque" | "outros";
  area: string;
  tecnologias: string[];
  problema: string;
  contribuicao: string;
  decisao: string;
  capa?: string;
  imagem?: string;
  legenda?: string;
  repositorio?: string;
}
export const projetos: readonly Projeto[] = [
  {
    slug: "genfit",
    titulo: "GenFit",
    grupo: "destaque",
    area: "Backend e IA",
    tecnologias: ["Python", "Flask", "Ollama"],
    capa: "genfit",
    problema:
      "Como transformar preferências pessoais em uma rotina de exercícios que possa ser consultada depois?",
    contribuicao:
      "Desenvolvi boa parte do backend em Flask, incluindo login, APIs, persistência com SQLAlchemy e integração com o Ollama para gerar os treinos.",
    decisao:
      "A aplicação consulta um modelo de linguagem local. O backend reúne as preferências do usuário e guarda os dados necessários para consultar a rotina gerada.",
    imagem: "/projetos/genfit-original.webp",
    legenda: "Tela inicial do GenFit.",
    repositorio: "https://github.com/Gabriel-olimpio/genfit-app",
  },
  {
    slug: "reserva-de-salas",
    titulo: "Sistema de Reserva de Salas",
    grupo: "destaque",
    area: "Sistemas distribuídos",
    tecnologias: ["PostgreSQL", "RabbitMQ", "APIs REST"],
    capa: "reservas",
    problema:
      "Duas pessoas podem tentar reservar a mesma sala para o mesmo horário. Como confirmar apenas uma reserva e manter os serviços informados?",
    contribuicao:
      "Implementei a API transacional de reservas, o controle de concorrência e a integração entre reservas, chaves e notificações.",
    decisao:
      "A reserva e seu evento são registrados na mesma transação. Uma outbox permite publicar o evento para os demais serviços depois da confirmação.",
    imagem: "/projetos/reservas-original.webp",
    legenda: "Modelo de dados do serviço de reservas e seus participantes.",
    repositorio:
      "https://github.com/yasminlimaa/sistema-reserva-salas-biblioteca",
  },
  {
    slug: "barberalgo",
    titulo: "BarberAlgo",
    grupo: "destaque",
    area: "Aplicação web",
    tecnologias: ["Next.js", "TypeScript", "Prisma"],
    capa: "barberalgo",
    problema:
      "Clientes, barbeiros e administradores precisam de visões diferentes da mesma agenda de atendimentos.",
    contribuicao:
      "Desenvolvi a agenda do barbeiro e telas administrativas, ajustei a navegação por perfil e adicionei testes com Selenium.",
    decisao:
      "O menu lateral acompanha o perfil de quem entrou. O barbeiro encontra sua agenda, enquanto o administrador gerencia usuários e serviços.",
    imagem: "/projetos/barberalgo-original.webp",
    legenda: "Diagrama de atividades do fluxo de agendamento do BarberAlgo.",
    repositorio: "https://github.com/Gabriel-olimpio/barbearia-pds",
  },
  {
    slug: "vmtranslator",
    titulo: "VMTranslator",
    grupo: "outros",
    area: "Compiladores",
    tecnologias: ["Python", "Assembly Hack"],
    problema:
      "Traduzir comandos de uma máquina virtual para instruções da plataforma Hack.",
    contribuicao:
      "Implementei o tradutor em Python, incluindo chamadas de função, retorno e manipulação da pilha.",
    decisao:
      "A tradução preserva os segmentos do chamador para que funções aninhadas e recursivas possam retornar corretamente.",
    repositorio: "https://github.com/Gabriel-olimpio/vmtranslator",
  },
  {
    slug: "automacao-de-faturas",
    titulo: "Automação de faturas",
    grupo: "outros",
    area: "Automação",
    tecnologias: ["Python", "Excel"],
    problema:
      "Conferir lançamentos de faturas em uma planilha exige copiar informações repetidamente.",
    contribuicao:
      "Desenvolvi uma automação em Python para extrair dados das faturas e levá-los ao Excel.",
    decisao:
      "Escolhi a planilha como formato de saída para facilitar a conferência dos lançamentos.",
  },
  {
    slug: "baia-neon",
    titulo: "Baía Neon",
    grupo: "outros",
    area: "Portfólio interativo",
    tecnologias: ["Next.js", "TypeScript", "Phaser"],
    problema:
      "Apresentar meu trabalho a quem tem pouco tempo e oferecer uma cidade para quem gosta de explorar.",
    contribuicao:
      "Defini a experiência, escolhi a direção de arte e os detalhes pessoais da cidade. O Snow, meu Akita, ganhou um lugar na orla.",
    decisao:
      "As pastas de projetos têm endereços próprios e também podem ser abertas pelo computador do laboratório.",
    imagem: "/cidade/orla.webp",
    legenda: "A praça da orla na Baía Neon.",
  },
];
export const destaques = projetos.filter((p) => p.grupo === "destaque");
export function buscarProjeto(slug: string) {
  return projetos.find((p) => p.slug === slug);
}
