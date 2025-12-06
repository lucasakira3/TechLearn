// src/assets/forum.js
// Estrutura de dados para o fórum/comunidade

export const topicosDB = [
  {
    id: "t1",
    titulo: "Como começar com React Hooks?",
    conteudo: "Estou começando a aprender React e gostaria de entender melhor os Hooks. Alguém tem dicas ou recursos recomendados?",
    autor: {
      nome: "Ana Silva",
      avatar: "A",
      id: "u1",
      email: "ana@exemplo.com"
    },
    categoria: "Dúvidas",
    tags: ["JavaScript", "React", "Frontend"],
    imagem: null,
    curtidas: 24,
    comentarios: 8,
    data: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 horas atrás
    visualizacoes: 156,
    fixado: false
  },
  {
    id: "t2",
    titulo: "Meu primeiro projeto: Clone do Netflix",
    conteudo: "Finalmente terminei meu primeiro projeto grande! Fiz um clone do Netflix usando React e Tailwind CSS. Querem ver?",
    autor: {
      nome: "Carlos Mendes",
      avatar: "C",
      id: "u2",
      email: "carlos@exemplo.com"
    },
    categoria: "Projetos",
    tags: ["React", "Tailwind", "Projetos"],
    imagem: "https://via.placeholder.com/600x300/252a38/43d9ad?text=Clone+Netflix",
    curtidas: 89,
    comentarios: 23,
    data: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 horas atrás
    visualizacoes: 342,
    fixado: false
  },
  {
    id: "t3",
    titulo: "Preciso de ajuda com erro no Node.js",
    conteudo: "Estou recebendo o erro 'Cannot find module' ao tentar importar um módulo. Já verifiquei o package.json e está tudo certo. Alguém pode ajudar?",
    autor: {
      nome: "Maria Santos",
      avatar: "M",
      id: "u3",
      email: "maria@exemplo.com"
    },
    categoria: "Ajuda",
    tags: ["Node.js", "JavaScript", "Backend"],
    imagem: null,
    curtidas: 12,
    comentarios: 15,
    data: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 dia atrás
    visualizacoes: 98,
    fixado: false
  },
  {
    id: "t4",
    titulo: "Dicas para entrevista técnica em Python",
    conteudo: "Tenho uma entrevista técnica semana que vem focada em Python. Quais são os tópicos mais importantes para revisar?",
    autor: {
      nome: "João Oliveira",
      avatar: "J",
      id: "u4",
      email: "joao@exemplo.com"
    },
    categoria: "Dúvidas",
    tags: ["Python", "Carreira", "Entrevistas"],
    imagem: null,
    curtidas: 45,
    comentarios: 19,
    data: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 dias atrás
    visualizacoes: 234,
    fixado: true
  },
  {
    id: "t5",
    titulo: "Compartilhando: API REST completa com Express",
    conteudo: "Criei uma API REST completa usando Express.js com autenticação JWT, validação e testes. Código no GitHub!",
    autor: {
      nome: "Pedro Costa",
      avatar: "P",
      id: "u5",
      email: "pedro@exemplo.com"
    },
    categoria: "Projetos",
    tags: ["Node.js", "Express", "API", "Backend"],
    imagem: null,
    curtidas: 67,
    comentarios: 12,
    data: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 horas atrás
    visualizacoes: 189,
    fixado: false
  },
  {
    id: "t6",
    titulo: "Como fazer deploy de aplicação React?",
    conteudo: "Terminei minha aplicação React e agora quero colocar no ar. Qual é a melhor opção gratuita para deploy? Vercel, Netlify ou outra?",
    autor: {
      nome: "Lucas Ferreira",
      avatar: "L",
      id: "u6",
      email: "lucas@exemplo.com"
    },
    categoria: "Ajuda",
    tags: ["React", "Deploy", "DevOps"],
    imagem: null,
    curtidas: 34,
    comentarios: 28,
    data: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 horas atrás
    visualizacoes: 267,
    fixado: false
  },
  {
    id: "t7",
    titulo: "Projeto: Dashboard de Analytics",
    conteudo: "Desenvolvi um dashboard completo de analytics usando React, Chart.js e Material-UI. Inclui gráficos interativos e filtros avançados.",
    autor: {
      nome: "Fernanda Lima",
      avatar: "F",
      id: "u7",
      email: "fernanda@exemplo.com"
    },
    categoria: "Projetos",
    tags: ["React", "Data Visualization", "UI/UX"],
    imagem: "https://via.placeholder.com/600x300/252a38/e95dff?text=Dashboard+Analytics",
    curtidas: 102,
    comentarios: 31,
    data: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 horas atrás
    visualizacoes: 456,
    fixado: false
  },
  {
    id: "t8",
    titulo: "Diferença entre let, const e var em JavaScript",
    conteudo: "Alguém pode explicar de forma clara a diferença entre let, const e var? Ainda fico confuso sobre quando usar cada um.",
    autor: {
      nome: "Rafael Alves",
      avatar: "R",
      id: "u8",
      email: "rafael@exemplo.com"
    },
    categoria: "Dúvidas",
    tags: ["JavaScript", "Fundamentos"],
    imagem: null,
    curtidas: 18,
    comentarios: 9,
    data: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 dias atrás
    visualizacoes: 123,
    fixado: false
  }
];

export const categorias = [
  "Todos",
  "Dúvidas",
  "Projetos",
  "Ajuda",
  "Carreira",
  "Recursos"
];

// Função helper para buscar tópicos
export function getTopicos(categoria = "Todos", ordenacao = "recente") {
  // Carregar tópicos do localStorage (criados pelo usuário)
  const topicosSalvos = JSON.parse(localStorage.getItem('topicos_forum') || '[]');
  
  // Combinar tópicos padrão com os salvos
  let topicos = [...topicosDB, ...topicosSalvos];

  // Filtrar por categoria
  if (categoria !== "Todos") {
    topicos = topicos.filter(t => t.categoria === categoria);
  }

  // Ordenar
  if (ordenacao === "recente") {
    topicos.sort((a, b) => new Date(b.data) - new Date(a.data));
  } else if (ordenacao === "votado") {
    topicos.sort((a, b) => b.curtidas - a.curtidas);
  } else if (ordenacao === "comentado") {
    topicos.sort((a, b) => b.comentarios - a.comentarios);
  }

  // Tópicos fixados sempre no topo
  topicos.sort((a, b) => {
    if (a.fixado && !b.fixado) return -1;
    if (!a.fixado && b.fixado) return 1;
    return 0;
  });

  return topicos;
}

