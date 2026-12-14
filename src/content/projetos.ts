import type { Locale } from "@/i18n/locales";

export interface Projeto {
  slug: string;
  titulo: string;
  grupo: "destaque" | "outros";
  area: string;
  tecnologias: readonly string[];
  problema: string;
  contribuicao: string;
  decisao: string;
  capa?: string;
  imagem?: string;
  legenda?: string;
  repositorio?: string;
}

const identidade = {
  genfit: {
    slug: "genfit",
    titulo: "GenFit",
    grupo: "destaque",
    tecnologias: ["Python", "Flask", "Ollama"],
    capa: "genfit",
    imagem: "/projetos/genfit-original.webp",
    repositorio: "https://github.com/Gabriel-olimpio/genfit-app",
  },
  reservas: {
    slug: "reserva-de-salas",
    grupo: "destaque",
    tecnologias: ["PostgreSQL", "RabbitMQ", "APIs REST"],
    capa: "reservas",
    imagem: "/projetos/reservas-original.webp",
    repositorio:
      "https://github.com/yasminlimaa/sistema-reserva-salas-biblioteca",
  },
  barberalgo: {
    slug: "barberalgo",
    titulo: "BarberAlgo",
    grupo: "destaque",
    tecnologias: ["Next.js", "TypeScript", "Prisma"],
    capa: "barberalgo",
    imagem: "/projetos/barberalgo-original.webp",
    repositorio: "https://github.com/Gabriel-olimpio/barbearia-pds",
  },
  vmtranslator: {
    slug: "vmtranslator",
    titulo: "VMTranslator",
    grupo: "outros",
    tecnologias: ["Python", "Assembly Hack"],
    repositorio: "https://github.com/Gabriel-olimpio/vmtranslator",
  },
  faturas: {
    slug: "automacao-de-faturas",
    grupo: "outros",
    tecnologias: ["Python", "Excel"],
  },
} as const;

export const projetosPorIdioma: Record<Locale, readonly Projeto[]> = {
  en: [
    {
      ...identidade.genfit,
      area: "Backend and AI",
      problema:
        "How can personal preferences be turned into an exercise routine you can look up later?",
      contribuicao:
        "I built much of the Flask backend, including login, APIs, SQLAlchemy persistence, and the Ollama integration that generates the workouts.",
      decisao:
        "The application queries a local language model. The backend gathers the user's preferences and stores the data needed to look up the generated routine.",
      legenda: "GenFit home screen.",
    },
    {
      ...identidade.reservas,
      titulo: "Room Booking System",
      area: "Distributed systems",
      problema:
        "Two people can try to book the same room for the same time. How do you confirm only one booking and keep the services informed?",
      contribuicao:
        "I implemented the transactional reservations API, concurrency control, and the integration between reservations, keys, and notifications.",
      decisao:
        "The booking and its event are recorded in the same transaction. An outbox publishes the event to the other services after confirmation.",
      legenda:
        "Data model of the reservations service and its participants.",
    },
    {
      ...identidade.barberalgo,
      area: "Web application",
      problema:
        "Clients, barbers, and administrators need different views of the same appointment schedule.",
      contribuicao:
        "I built the barber's schedule and the admin screens, adjusted navigation by role, and added Selenium tests.",
      decisao:
        "The sidebar follows the role of whoever signed in. Barbers find their schedule, while administrators manage users and services.",
      legenda: "Activity diagram of the BarberAlgo booking flow.",
    },
    {
      ...identidade.vmtranslator,
      area: "Compilers",
      problema:
        "Translate commands from a virtual machine into instructions for the Hack platform.",
      contribuicao:
        "I implemented the translator in Python, including function calls, returns, and stack manipulation.",
      decisao:
        "The translation preserves the caller's segments so that nested and recursive functions can return correctly.",
    },
    {
      ...identidade.faturas,
      titulo: "Invoice Automation",
      area: "Automation",
      problema:
        "Checking invoice entries in a spreadsheet means copying information over and over.",
      contribuicao:
        "I built a Python automation to extract data from invoices and bring it into Excel.",
      decisao:
        "I chose the spreadsheet as the output format to make checking entries easier.",
    },
  ],
  "pt-BR": [
    {
      ...identidade.genfit,
      area: "Backend e IA",
      problema:
        "Como transformar preferências pessoais em uma rotina de exercícios que possa ser consultada depois?",
      contribuicao:
        "Desenvolvi boa parte do backend em Flask, incluindo login, APIs, persistência com SQLAlchemy e integração com o Ollama para gerar os treinos.",
      decisao:
        "A aplicação consulta um modelo de linguagem local. O backend reúne as preferências do usuário e guarda os dados necessários para consultar a rotina gerada.",
      legenda: "Tela inicial do GenFit.",
    },
    {
      ...identidade.reservas,
      titulo: "Sistema de Reserva de Salas",
      area: "Sistemas distribuídos",
      problema:
        "Duas pessoas podem tentar reservar a mesma sala para o mesmo horário. Como confirmar apenas uma reserva e manter os serviços informados?",
      contribuicao:
        "Implementei a API transacional de reservas, o controle de concorrência e a integração entre reservas, chaves e notificações.",
      decisao:
        "A reserva e seu evento são registrados na mesma transação. Uma outbox permite publicar o evento para os demais serviços depois da confirmação.",
      legenda:
        "Modelo de dados do serviço de reservas e seus participantes.",
    },
    {
      ...identidade.barberalgo,
      area: "Aplicação web",
      problema:
        "Clientes, barbeiros e administradores precisam de visões diferentes da mesma agenda de atendimentos.",
      contribuicao:
        "Desenvolvi a agenda do barbeiro e telas administrativas, ajustei a navegação por perfil e adicionei testes com Selenium.",
      decisao:
        "O menu lateral acompanha o perfil de quem entrou. O barbeiro encontra sua agenda, enquanto o administrador gerencia usuários e serviços.",
      legenda: "Diagrama de atividades do fluxo de agendamento do BarberAlgo.",
    },
    {
      ...identidade.vmtranslator,
      area: "Compiladores",
      problema:
        "Traduzir comandos de uma máquina virtual para instruções da plataforma Hack.",
      contribuicao:
        "Implementei o tradutor em Python, incluindo chamadas de função, retorno e manipulação da pilha.",
      decisao:
        "A tradução preserva os segmentos do chamador para que funções aninhadas e recursivas possam retornar corretamente.",
    },
    {
      ...identidade.faturas,
      titulo: "Automação de faturas",
      area: "Automação",
      problema:
        "Conferir lançamentos de faturas em uma planilha exige copiar informações repetidamente.",
      contribuicao:
        "Desenvolvi uma automação em Python para extrair dados das faturas e levá-los ao Excel.",
      decisao:
        "Escolhi a planilha como formato de saída para facilitar a conferência dos lançamentos.",
    },
  ],
};

export function obterProjetos(idioma: Locale): readonly Projeto[] {
  return projetosPorIdioma[idioma];
}

export function obterDestaques(idioma: Locale): readonly Projeto[] {
  return projetosPorIdioma[idioma].filter((p) => p.grupo === "destaque");
}

export function buscarProjeto(idioma: Locale, slug: string) {
  return projetosPorIdioma[idioma].find((p) => p.slug === slug);
}
