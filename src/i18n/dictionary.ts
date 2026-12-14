import type { Locale } from "./locales";

export interface Textos {
  pulo: string;
  navegacaoPrincipal: string;
  marcaInicio: string;
  email: string;
  redesContato: string;
  idioma: string;
  idiomaEn: string;
  idiomaPt: string;
  nav: {
    inicio: string;
    sobre: string;
    experiencia: string;
    hobbies: string;
    projetos: string;
  };
  inicio: {
    estudandoAgora: string;
    japones: string;
    projetosSelecionados: string;
    verTodos: string;
    experiencia: string;
    lerMais: string;
  };
  sobre: {
    eyebrow: string;
    titulo: string;
    formacao: string;
    contato: string;
    contatoTexto: string;
  };
  experiencia: {
    eyebrow: string;
    titulo: string;
    habilidades: string;
  };
  hobbies: {
    eyebrow: string;
    titulo: string;
    intro: string;
  };
  projetos: {
    eyebrow: string;
    titulo: string;
    intro: string;
  };
  projeto: {
    voltar: string;
    contribuicao: string;
    decisao: string;
    verCodigo: string;
    falarComigo: string;
  };
  naoEncontrado: {
    titulo: string;
    texto: string;
    voltarInicio: string;
  };
  metadata: {
    portfolio: string;
    descricao: string;
    sobre: string;
    experiencia: string;
    hobbies: string;
    projetos: string;
    projeto: string;
  };
}

export const textos: Record<Locale, Textos> = {
  en: {
    pulo: "Skip to content",
    navegacaoPrincipal: "Main navigation",
    marcaInicio: "Gabriel André, home",
    email: "Email",
    redesContato: "Social and contact",
    idioma: "Language",
    idiomaEn: "English",
    idiomaPt: "Português (Brasil)",
    nav: {
      inicio: "Home",
      sobre: "About",
      experiencia: "Experience",
      hobbies: "Hobbies",
      projetos: "Projects",
    },
    inicio: {
      estudandoAgora: "Studying now",
      japones:
        "I'm also studying Japanese to follow conversations, watch anime, and read manga.",
      projetosSelecionados: "Selected projects",
      verTodos: "See all projects",
      experiencia: "Experience",
      lerMais: "Read more",
    },
    sobre: {
      eyebrow: "About",
      titulo: "Who I am",
      formacao: "Education",
      contato: "Contact",
      contatoTexto:
        "To talk about projects and opportunities, find me here.",
    },
    experiencia: {
      eyebrow: "Experience",
      titulo: "Where I've worked",
      habilidades: "Skills",
    },
    hobbies: {
      eyebrow: "Hobbies",
      titulo: "Outside work",
      intro:
        "Not everything revolves around code. These are the things that fill the rest of my time.",
    },
    projetos: {
      eyebrow: "Projects",
      titulo: "What I've built",
      intro:
        "A selection of academic and personal work. Each project has a page with the problem, my contribution, and the technical decision behind it.",
    },
    projeto: {
      voltar: "← Projects",
      contribuicao: "My contribution",
      decisao: "Technical decision",
      verCodigo: "View the code on GitHub",
      falarComigo: "Talk to me",
    },
    naoEncontrado: {
      titulo: "Page not found",
      texto: "The address may have changed or never existed.",
      voltarInicio: "Back to home",
    },
    metadata: {
      portfolio: "Portfolio",
      descricao:
        "Portfolio of Gabriel André, a Computer Engineering student in São Luís. Projects, experience, and studies.",
      sobre: "About",
      experiencia: "Experience",
      hobbies: "Hobbies",
      projetos: "Projects",
      projeto: "Project",
    },
  },
  "pt-BR": {
    pulo: "Pular para o conteúdo",
    navegacaoPrincipal: "Navegação principal",
    marcaInicio: "Gabriel André, início",
    email: "Email",
    redesContato: "Redes e contato",
    idioma: "Idioma",
    idiomaEn: "English",
    idiomaPt: "Português (Brasil)",
    nav: {
      inicio: "Início",
      sobre: "Sobre",
      experiencia: "Experiência",
      hobbies: "Hobbies",
      projetos: "Projetos",
    },
    inicio: {
      estudandoAgora: "Estudando agora",
      japones:
        "Também estudo japonês para acompanhar conversas, assistir a animes e ler mangás.",
      projetosSelecionados: "Projetos selecionados",
      verTodos: "Ver todos os projetos",
      experiencia: "Experiência",
      lerMais: "Ler mais",
    },
    sobre: {
      eyebrow: "Sobre",
      titulo: "Quem eu sou",
      formacao: "Formação",
      contato: "Contato",
      contatoTexto:
        "Para conversar sobre projetos e oportunidades, me encontre por aqui.",
    },
    experiencia: {
      eyebrow: "Experiência",
      titulo: "Onde trabalhei",
      habilidades: "Habilidades",
    },
    hobbies: {
      eyebrow: "Hobbies",
      titulo: "Fora do trabalho",
      intro:
        "Nem tudo gira em torno de código. Estas são as coisas que ocupam o resto do meu tempo.",
    },
    projetos: {
      eyebrow: "Projetos",
      titulo: "O que eu já construí",
      intro:
        "Uma seleção de trabalhos acadêmicos e pessoais. Cada projeto tem uma página com o problema, a minha contribuição e a decisão técnica por trás.",
    },
    projeto: {
      voltar: "← Projetos",
      contribuicao: "Minha contribuição",
      decisao: "Decisão técnica",
      verCodigo: "Ver o código no GitHub",
      falarComigo: "Falar comigo",
    },
    naoEncontrado: {
      titulo: "Página não encontrada",
      texto: "O endereço pode ter mudado ou nunca existiu.",
      voltarInicio: "Voltar para o início",
    },
    metadata: {
      portfolio: "Portfólio",
      descricao:
        "Portfólio de Gabriel André, estudante de Engenharia da Computação em São Luís. Projetos, experiência e estudos.",
      sobre: "Sobre",
      experiencia: "Experiência",
      hobbies: "Hobbies",
      projetos: "Projetos",
      projeto: "Projeto",
    },
  },
};
