import type { Locale } from "@/i18n/locales";

export interface Formacao {
  curso: string;
  instituicao: string;
  situacao: string;
}

export interface Experiencia {
  papel: string;
  organizacao: string;
  projeto: string;
  descricao: string;
  tecnologias: string[];
}

export interface Hobby {
  titulo: string;
  texto: string;
}

export interface GrupoDeHabilidades {
  titulo: string;
  itens: string[];
}

export interface Perfil {
  nome: string;
  cidade: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  apresentacao: string;
  bio: readonly string[];
  estudando: string;
  formacao: readonly Formacao[];
  experiencia: readonly Experiencia[];
  habilidades: readonly GrupoDeHabilidades[];
  hobbies: readonly Hobby[];
}

const contato = {
  nome: "Gabriel André",
  cidade: "São Luís, MA",
  email: "gabrielandre699@gmail.com",
  github: "https://github.com/Gabriel-olimpio",
  linkedin: "https://www.linkedin.com/in/gabriel-andr%C3%A9",
  instagram: "https://www.instagram.com/gabrielandre__/",
} as const;

export const perfis: Record<Locale, Perfil> = {
  en: {
    ...contato,
    apresentacao:
      "I'm Gabriel, a Computer Engineering student at UFMA. I build web applications, APIs, and Python automations.",
    bio: [
      "I study Computer Engineering at the Federal University of Maranhão, where I also completed a bachelor's degree in Science and Technology.",
      "I like to understand how things work under the hood: data modeling, service-to-service calls, and the path information takes before it becomes a screen.",
    ],
    estudando:
      "Computer Engineering at UFMA, focused on web development and APIs.",
    formacao: [
      {
        curso: "Computer Engineering",
        instituicao: "Federal University of Maranhão",
        situacao: "In progress",
      },
      {
        curso: "Bachelor's in Science and Technology",
        instituicao: "Federal University of Maranhão",
        situacao: "Completed",
      },
    ],
    experiencia: [
      {
        papel: "Software development",
        organizacao: "THERA Lab",
        projeto: "CESJO audit system",
        descricao:
          "I built registration flows for the CESJO audit system, with REST API integration and form validation.",
        tecnologias: ["TypeScript", "REST APIs", "React Hook Form", "Zod"],
      },
    ],
    habilidades: [
      {
        titulo: "Languages",
        itens: ["Python", "TypeScript", "Node.js"],
      },
      {
        titulo: "Web",
        itens: ["React", "Next.js", "REST APIs"],
      },
      {
        titulo: "Data and integrations",
        itens: ["PostgreSQL", "SQLAlchemy", "Ollama"],
      },
    ],
    hobbies: [
      {
        titulo: "Japanese",
        texto:
          "I study Japanese to follow conversations, watch anime, and read manga.",
      },
      {
        titulo: "Anime and manga",
        texto: "My favorite anime is Cowboy Bebop.",
      },
      {
        titulo: "Games",
        texto: "Battlefield 4 was my favorite game for a long time.",
      },
      {
        titulo: "Cooking",
        texto: "I like making pizza and I'm learning to make ice cream at home.",
      },
      {
        titulo: "Cycling",
        texto: "I like cycling around the city.",
      },
      {
        titulo: "Snow",
        texto: "My Akita, Snow, often shows up in the photos.",
      },
    ],
  },
  "pt-BR": {
    ...contato,
    apresentacao:
      "Sou Gabriel, estudante de Engenharia da Computação na UFMA. Desenvolvo aplicações web, APIs e automações em Python.",
    bio: [
      "Estudo Engenharia da Computação na Universidade Federal do Maranhão, onde também concluí o bacharelado em Ciência e Tecnologia.",
      "Gosto de entender como as coisas funcionam por dentro: modelagem de dados, chamadas entre serviços e o caminho que uma informação percorre até virar uma tela.",
    ],
    estudando:
      "Engenharia da Computação na UFMA, com foco em desenvolvimento web e APIs.",
    formacao: [
      {
        curso: "Engenharia da Computação",
        instituicao: "Universidade Federal do Maranhão",
        situacao: "Em andamento",
      },
      {
        curso: "Bacharelado em Ciência e Tecnologia",
        instituicao: "Universidade Federal do Maranhão",
        situacao: "Concluído",
      },
    ],
    experiencia: [
      {
        papel: "Desenvolvimento de software",
        organizacao: "Laboratório THERA",
        projeto: "Sistema de auditoria CESJO",
        descricao:
          "Desenvolvi fluxos de cadastro para o sistema de auditoria CESJO, com integração a APIs REST e validação de formulários.",
        tecnologias: ["TypeScript", "APIs REST", "React Hook Form", "Zod"],
      },
    ],
    habilidades: [
      {
        titulo: "Linguagens",
        itens: ["Python", "TypeScript", "Node.js"],
      },
      {
        titulo: "Web",
        itens: ["React", "Next.js", "APIs REST"],
      },
      {
        titulo: "Dados e integrações",
        itens: ["PostgreSQL", "SQLAlchemy", "Ollama"],
      },
    ],
    hobbies: [
      {
        titulo: "Japonês",
        texto:
          "Estudo japonês para acompanhar conversas, assistir a animes e ler mangás.",
      },
      {
        titulo: "Animes e mangás",
        texto: "Meu anime favorito é Cowboy Bebop.",
      },
      {
        titulo: "Jogos",
        texto: "Battlefield 4 foi meu jogo favorito por muito tempo.",
      },
      {
        titulo: "Cozinha",
        texto:
          "Gosto de fazer pizza e estou aprendendo a fazer sorvete em casa.",
      },
      {
        titulo: "Pedal",
        texto: "Gosto de pedalar pela cidade.",
      },
      {
        titulo: "Snow",
        texto: "Meu Akita, o Snow, costuma aparecer nas fotos.",
      },
    ],
  },
};

export const perfil = perfis.en;

export const redes = [
  { rotulo: "LinkedIn", href: perfis.en.linkedin },
  { rotulo: "GitHub", href: perfis.en.github },
  ...(perfis.en.instagram
    ? [{ rotulo: "Instagram", href: perfis.en.instagram }]
    : []),
];
