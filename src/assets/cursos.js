// src/assets/cursos.js

export const cursosDB = {
  c1: {
    id: "c1",
    title: "Intro a React",
    author: "Akira",
    progress: 45,
    tags: ["frontend", "react"],
    xp: 320,
    description: "Tudo sobre o básico de React...",
    aulas: [
      {
        id: 1,
        title: "O que é React?",
        dur: "10 min",
        done: true,
        videoId: "Ke90Tje7VS0"
      },
      {
        id: 2,
        title: "Componentes",
        dur: "15 min",
        done: false,
        videoId: "00nfvN2UTZc"
      },
      {
        id: 3,
        title: "Estado e Props",
        dur: "12 min",
        done: false,
        videoId: "IYvD9oBCuJI"
      }
    ]
  },

  c2: {
    id: "c2",
    title: "Git Básico",
    author: "Maria",
    progress: 10,
    tags: ["vcs", "workflow"],
    xp: 200,
    description: "Aprenda versionamento com Git...",
    aulas: [
      {
        id: 1,
        title: "Iniciando com Git",
        dur: "10 min",
        done: false,
        videoId: "SWYqp7iY_Tc"
      },
      {
        id: 2,
        title: "Commits e Histórico",
        dur: "12 min",
        done: false,
        videoId: "sStBPj7JJpM"
      }
    ]
  },

  c3: {
    id: "c3",
    title: "Design Thinking",
    author: "João",
    progress: 90,
    tags: ["ux", "softskills"],
    xp: 500,
    description: "Crie soluções incríveis aplicando Design Thinking...",
    aulas: [
      {
        id: 1,
        title: "Empatia",
        dur: "14 min",
        done: true,
        videoId: "a7sEoEvT8l8"
      },
      {
        id: 2,
        title: "Definição",
        dur: "16 min",
        done: true,
        videoId: "7hZMGSamsYA"
      }
    ]
  },

  c4: {
    id: "c4",
    title: "Node.js Essencial",
    author: "Lu",
    progress: 90,
    tags: ["backend", "node"],
    xp: 250,
    description: "Primeiros passos no Node.js",
    aulas: [
      {
        id: 1,
        title: "Node e NPM",
        dur: "12 min",
        done: true,
        videoId: "TlB_eWDSMt4"
      }
    ]
  },

  c5: {
    id: "c5",
    title: "Python para Iniciantes",
    author: "Leo",
    progress: 90,
    tags: ["backend", "python"],
    xp: 400,
    description: "Aprenda Python começando do zero...",
    aulas: [
      {
        id: 1,
        title: "Sintaxe básica",
        dur: "17 min",
        done: true,
        videoId: "rfscVS0vtbw"
      }
    ]
  },

  c6: {
    id: "c6",
    title: "UI/UX Foundations",
    author: "Ana",
    progress: 90,
    tags: ["design", "ux"],
    xp: 300,
    description: "Fundamentos essenciais de UI/UX",
    aulas: [
      {
        id: 1,
        title: "O que é UX?",
        dur: "18 min",
        done: true,
        videoId: "WAi6ixIfdd4"
      }
    ]
  }
};
