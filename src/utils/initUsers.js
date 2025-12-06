// src/utils/initUsers.js
// Inicializa usuários de exemplo para o fórum

import { readUsers, writeUsers } from "./auth";

export function inicializarUsuariosExemplo() {
  const users = readUsers();
  
  // Mapeamento de IDs dos autores para emails
  const usuariosExemplo = {
    "ana@exemplo.com": {
      nome: "Ana Silva",
      email: "ana@exemplo.com",
      senhaHash: btoa("gs2_salt_v1:senha123"),
      bio: "Desenvolvedora Frontend apaixonada por React e JavaScript. Sempre aprendendo e compartilhando conhecimento!",
      avatar: "",
      xpTotal: 1250,
      cursosAtivos: ["c1"],
      cursosConcluidos: ["c3", "c6"],
      github: "https://github.com/anasilva",
      linkedin: "https://linkedin.com/in/anasilva",
      portfolio: "https://anasilva.dev",
      createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true
    },
    "carlos@exemplo.com": {
      nome: "Carlos Mendes",
      email: "carlos@exemplo.com",
      senhaHash: btoa("gs2_salt_v1:senha123"),
      bio: "Full Stack Developer | React | Node.js | Criando projetos incríveis e compartilhando experiências.",
      avatar: "",
      xpTotal: 2100,
      cursosAtivos: ["c4"],
      cursosConcluidos: ["c1", "c2", "c5"],
      github: "https://github.com/carlosmendes",
      linkedin: "https://linkedin.com/in/carlosmendes",
      portfolio: "https://carlosmendes.dev",
      createdAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true
    },
    "maria@exemplo.com": {
      nome: "Maria Santos",
      email: "maria@exemplo.com",
      senhaHash: btoa("gs2_salt_v1:senha123"),
      bio: "Backend Developer especializada em Node.js e APIs REST. Adoro ajudar outros desenvolvedores!",
      avatar: "",
      xpTotal: 1800,
      cursosAtivos: ["c2"],
      cursosConcluidos: ["c4", "c5"],
      github: "https://github.com/mariasantos",
      linkedin: "https://linkedin.com/in/mariasantos",
      portfolio: null,
      createdAt: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true
    },
    "joao@exemplo.com": {
      nome: "João Oliveira",
      email: "joao@exemplo.com",
      senhaHash: btoa("gs2_salt_v1:senha123"),
      bio: "Desenvolvedor Python | Data Science | Sempre em busca de novos desafios e oportunidades de crescimento.",
      avatar: "",
      xpTotal: 950,
      cursosAtivos: ["c5"],
      cursosConcluidos: ["c3"],
      github: "https://github.com/joaooliveira",
      linkedin: "https://linkedin.com/in/joaooliveira",
      portfolio: "https://joaooliveira.dev",
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true
    },
    "pedro@exemplo.com": {
      nome: "Pedro Costa",
      email: "pedro@exemplo.com",
      senhaHash: btoa("gs2_salt_v1:senha123"),
      bio: "Desenvolvedor Backend | Express | MongoDB | Compartilhando conhecimento sobre APIs e arquitetura de software.",
      avatar: "",
      xpTotal: 1650,
      cursosAtivos: [],
      cursosConcluidos: ["c4", "c2"],
      github: "https://github.com/pedrocosta",
      linkedin: "https://linkedin.com/in/pedrocosta",
      portfolio: null,
      createdAt: new Date(Date.now() - 80 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true
    },
    "lucas@exemplo.com": {
      nome: "Lucas Ferreira",
      email: "lucas@exemplo.com",
      senhaHash: btoa("gs2_salt_v1:senha123"),
      bio: "Frontend Developer | React | TypeScript | Apaixonado por criar interfaces incríveis e experiências de usuário.",
      avatar: "",
      xpTotal: 1400,
      cursosAtivos: ["c1", "c6"],
      cursosConcluidos: ["c3"],
      github: "https://github.com/lucasferreira",
      linkedin: "https://linkedin.com/in/lucasferreira",
      portfolio: "https://lucasferreira.dev",
      createdAt: new Date(Date.now() - 70 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true
    },
    "fernanda@exemplo.com": {
      nome: "Fernanda Lima",
      email: "fernanda@exemplo.com",
      senhaHash: btoa("gs2_salt_v1:senha123"),
      bio: "UI/UX Designer & Frontend Developer | Criando designs bonitos e funcionais. Amo trabalhar com React e design systems.",
      avatar: "",
      xpTotal: 1950,
      cursosAtivos: [],
      cursosConcluidos: ["c6", "c3", "c1"],
      github: "https://github.com/fernandalima",
      linkedin: "https://linkedin.com/in/fernandalima",
      portfolio: "https://fernandalima.design",
      createdAt: new Date(Date.now() - 110 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true
    },
    "rafael@exemplo.com": {
      nome: "Rafael Alves",
      email: "rafael@exemplo.com",
      senhaHash: btoa("gs2_salt_v1:senha123"),
      bio: "Desenvolvedor JavaScript | Estudando fundamentos e sempre disposto a ajudar iniciantes na jornada de programação.",
      avatar: "",
      xpTotal: 650,
      cursosAtivos: ["c1", "c2"],
      cursosConcluidos: [],
      github: "https://github.com/rafaelalves",
      linkedin: null,
      portfolio: null,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      verified: true
    }
  };

  // Mapear IDs dos autores para emails
  const idToEmail = {
    "u1": "ana@exemplo.com",
    "u2": "carlos@exemplo.com",
    "u3": "maria@exemplo.com",
    "u4": "joao@exemplo.com",
    "u5": "pedro@exemplo.com",
    "u6": "lucas@exemplo.com",
    "u7": "fernanda@exemplo.com",
    "u8": "rafael@exemplo.com"
  };

  // Adicionar usuários que ainda não existem
  let atualizado = false;
  Object.entries(usuariosExemplo).forEach(([email, dados]) => {
    if (!users[email]) {
      users[email] = dados;
      atualizado = true;
    }
  });

  // Salvar mapeamento de IDs
  if (atualizado) {
    writeUsers(users);
    localStorage.setItem('gs2_id_to_email', JSON.stringify(idToEmail));
  }

  return { users, idToEmail };
}

// Função para obter email a partir do ID
export function getIdToEmail() {
  try {
    return JSON.parse(localStorage.getItem('gs2_id_to_email') || '{}');
  } catch {
    return {};
  }
}

// Função para obter email do autor
export function getEmailFromAutor(autor) {
  const idToEmail = getIdToEmail();
  
  // Se tem email, retorna direto
  if (autor.email) {
    return autor.email.toLowerCase();
  }
  
  // Se tem ID, busca no mapeamento
  if (autor.id && idToEmail[autor.id]) {
    return idToEmail[autor.id].toLowerCase();
  }
  
  // Fallback: tenta usar o ID como email (caso seja um email)
  if (autor.id && autor.id.includes('@')) {
    return autor.id.toLowerCase();
  }
  
  return null;
}

