// src/assets/quizzes.js
// Estrutura: { cursoId: { aulaId: quiz } }

export const quizzesDB = {
  c1: {
    // Quiz para a aula 1 do curso c1
    1: {
      id: "quiz_c1_a1",
      titulo: "Quiz: O que é React?",
      perguntas: [
        {
          pergunta: "O que é React?",
          opcoes: [
            "Uma linguagem de programação",
            "Uma biblioteca JavaScript para construir interfaces de usuário",
            "Um framework backend",
            "Um banco de dados"
          ],
          respostaCorreta: 1
        },
        {
          pergunta: "React foi desenvolvido por qual empresa?",
          opcoes: [
            "Google",
            "Microsoft",
            "Facebook (Meta)",
            "Amazon"
          ],
          respostaCorreta: 2
        },
        {
          pergunta: "Qual é a principal característica do React?",
          opcoes: [
            "Programação orientada a objetos",
            "Componentes reutilizáveis",
            "Banco de dados relacional",
            "Servidor web"
          ],
          respostaCorreta: 1
        },
        {
          pergunta: "O que é JSX?",
          opcoes: [
            "Uma extensão de JavaScript",
            "Uma sintaxe que permite escrever HTML dentro de JavaScript",
            "Um framework separado",
            "Uma linguagem de marcação"
          ],
          respostaCorreta: 1
        },
        {
          pergunta: "React usa um conceito chamado Virtual DOM. Por quê?",
          opcoes: [
            "Para melhorar a segurança",
            "Para melhorar o desempenho ao atualizar a interface",
            "Para facilitar o armazenamento de dados",
            "Para reduzir o tamanho do código"
          ],
          respostaCorreta: 1
        }
      ]
    },
    2: {
      id: "quiz_c1_a2",
      titulo: "Quiz: Componentes",
      perguntas: [
        {
          pergunta: "O que é um componente React?",
          opcoes: [
            "Uma função que retorna HTML",
            "Uma função ou classe que retorna elementos React",
            "Um arquivo CSS",
            "Uma variável JavaScript"
          ],
          respostaCorreta: 1
        },
        {
          pergunta: "Como você cria um componente funcional?",
          opcoes: [
            "function Component() { return <div>Hello</div>; }",
            "component Component = () => {}",
            "createComponent('Component')",
            "new Component()"
          ],
          respostaCorreta: 0
        },
        {
          pergunta: "Qual é a convenção de nomenclatura para componentes?",
          opcoes: [
            "camelCase",
            "snake_case",
            "PascalCase",
            "kebab-case"
          ],
          respostaCorreta: 2
        }
      ]
    }
  },
  c2: {
    1: {
      id: "quiz_c2_a1",
      titulo: "Quiz: Iniciando com Git",
      perguntas: [
        {
          pergunta: "O que é Git?",
          opcoes: [
            "Um editor de código",
            "Um sistema de controle de versão distribuído",
            "Uma linguagem de programação",
            "Um servidor web"
          ],
          respostaCorreta: 1
        },
        {
          pergunta: "Qual comando inicializa um repositório Git?",
          opcoes: [
            "git start",
            "git init",
            "git create",
            "git new"
          ],
          respostaCorreta: 1
        },
        {
          pergunta: "O que faz o comando 'git add .'?",
          opcoes: [
            "Adiciona todos os arquivos ao staging area",
            "Remove todos os arquivos",
            "Cria um novo repositório",
            "Faz commit de todos os arquivos"
          ],
          respostaCorreta: 0
        },
        {
          pergunta: "Qual comando faz commit das mudanças?",
          opcoes: [
            "git save",
            "git commit",
            "git push",
            "git store"
          ],
          respostaCorreta: 1
        }
      ]
    }
  },
  c3: {
    1: {
      id: "quiz_c3_a1",
      titulo: "Quiz: Empatia",
      perguntas: [
        {
          pergunta: "O que é empatia no Design Thinking?",
          opcoes: [
            "Entender as necessidades do usuário",
            "Criar produtos bonitos",
            "Fazer pesquisas de mercado",
            "Desenvolver código"
          ],
          respostaCorreta: 0
        },
        {
          pergunta: "Qual é a primeira fase do Design Thinking?",
          opcoes: [
            "Prototipagem",
            "Empatia",
            "Teste",
            "Ideação"
          ],
          respostaCorreta: 1
        }
      ]
    }
  }
};

// Função helper para buscar quiz
export function getQuiz(cursoId, aulaId) {
  return quizzesDB[cursoId]?.[aulaId] || null;
}

