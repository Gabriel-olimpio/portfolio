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

export const perfil = {
  nome: "Gabriel André",
  cidade: "São Luís, MA",
  email: "gabrielandre699@gmail.com",
  github: "https://github.com/Gabriel-olimpio",
  linkedin: "https://www.linkedin.com/in/gabriel-andr%C3%A9",
  instagram: "https://www.instagram.com/gabrielandre__/",
  apresentacao:
    "Sou Gabriel, estudante de Engenharia da Computação na UFMA. Desenvolvo aplicações web, APIs e automações em Python.",
  bio: [
    "Estudo Engenharia da Computação na Universidade Federal do Maranhão, onde também concluí o bacharelado em Ciência e Tecnologia.",
    "Gosto de entender como as coisas funcionam por dentro: modelagem de dados, chamadas entre serviços e o caminho que uma informação percorre até virar uma tela.",
  ],
  estudando: "Engenharia da Computação na UFMA, com foco em desenvolvimento web e APIs.",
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
  ] satisfies readonly Formacao[],
  experiencia: [
    {
      papel: "Desenvolvimento de software",
      organizacao: "Laboratório THERA",
      projeto: "Sistema de auditoria CESJO",
      descricao:
        "Desenvolvi fluxos de cadastro para o sistema de auditoria CESJO, com integração a APIs REST e validação de formulários.",
      tecnologias: ["TypeScript", "APIs REST", "React Hook Form", "Zod"],
    },
  ] satisfies readonly Experiencia[],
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
  ] satisfies readonly GrupoDeHabilidades[],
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
  ] satisfies readonly Hobby[],
} as const;

export const redes = [
  { rotulo: "LinkedIn", href: perfil.linkedin },
  { rotulo: "GitHub", href: perfil.github },
  ...(perfil.instagram
    ? [{ rotulo: "Instagram", href: perfil.instagram }]
    : []),
];
