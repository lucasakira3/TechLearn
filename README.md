# 🧠 TechLearn — Plataforma de Estudos em Tecnologia

A **TechLearn** é uma plataforma educacional desenvolvida em React para o aprendizado de diversas áreas da tecnologia, com cursos em vídeo, fóruns de discussão, certificados digitais, área de vagas e perfil do estudante.  
Ela foi projetada para ser intuitiva, responsiva e escalável, oferecendo uma experiência contínua e personalizada de aprendizado.

---

## 🚀 Sumário

- [Pré-requisitos](#-pré-requisitos)  
- [Instalação](#-instalação)  
- [Executando em desenvolvimento](#-executando-em-desenvolvimento)  
- [Build de produção](#-build-de-produkção)  
- [Principais Funcionalidades](#-principais-funcionalidades)  
- [Estrutura das Páginas](#-estrutura-das-páginas)  
- [Tecnologias utilizadas](#-tecnologias-utilizadas)  
- [Como avaliar rapidamente](#-como-avaliar-rapidamente)  
- [Possíveis problemas / FAQ](#-possíveis-problemas--faq)

---

## ✅ Pré-requisitos

- **Node.js >= 18**  
- NPM, Yarn ou PNPM  
- Recomendado: navegador atualizado (Chrome/Firefox/Edge)

Verifique sua versão do Node:
```bash
node -v
```

---

## 📦 Instalação

1. Extraia o zip do projeto  
2. Entre no diretório

```bash
cd GS2-main
```

3. Instale as dependências

```bash
npm install
```

---

## ▶️ Executando em desenvolvimento

```bash
npm run dev
```

- A aplicação abrirá geralmente em:
```
http://localhost:5173/
```

---

## 🏗️ Build de produção

```bash
npm run build
npm run preview
```

---

## 🌟 Principais Funcionalidades

A TechLearn inclui:

✔ Sistema de login/cadastro  
✔ Recuperação de senha  
✔ Listagem de cursos por categoria  
✔ Player de aulas com progresso salvo  
✔ Fórum de discussão colaborativa  
✔ Perfil do usuário com histórico  
✔ Sistema de notificações  
✔ Geração de certificado de conclusão  
✔ Busca por cursos e tópicos  
✔ Página de vagas com detalhes  
✔ Visualização completa de curso e módulos  

---

## 🧩 Estrutura das Páginas

As páginas principais estão em:

`src/pages/`

| Página | Função |
|--------|--------|
| LandingPage.jsx | Página inicial de apresentação da plataforma |
| Login.jsx / Cadastro.jsx | Acesso dos usuários |
| Cursos.jsx | Visualização geral dos cursos |
| CursoDetalhes.jsx | Conteúdo do curso selecionado |
| AulaPlayer.jsx | Player de aula com controle de progresso |
| Forum.jsx | Discussões entre alunos |
| CriarTopico.jsx | Criação de tópicos no fórum |
| TopicoDetalhes.jsx | Visualização de tópico e respostas |
| PerfilUsuario.jsx | Perfil individual com histórico |
| Certificados.jsx | Certificados concluídos |
| CertificadoModelo.jsx | Renderização visual do certificado |
| Vagas.jsx / VagaDetalhes.jsx | Listagem e detalhes de vagas de emprego |
| Busca.jsx | Busca global na plataforma |

---

## 🛠️ Tecnologias utilizadas

- **React + Vite**
- React Hooks  
- CSS modularizado  
- Componentização reutilizável  
- JSON local para simulação de dados (se aplicável)
- Deploy em ambiente web estático (ex.: Vercel/Netlify)

---

## 🧪 Como avaliar rapidamente

1. Inicie a aplicação com `npm run dev`  
2. Crie um usuário novo em `Cadastro`  
3. Navegue pelos cursos  
4. Inicie uma aula  
5. Pare e volte — o progresso é mantido  
6. Entre no Fórum e consulte um tópico  
7. Veja o perfil do usuário  
8. Simule conclusão de curso e gere certificado  
9. Veja as vagas disponíveis  

---

## ❗ Possíveis problemas / FAQ

- **Erro ao instalar dependências**  
  → Apague node_modules e reinstale  
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```
  
- **A porta 5173 já está em uso**  
  → O Vite escolherá outra porta automaticamente  

- **Erro de import**  
  → Certifique-se de que os caminhos relativos estão corretos  

---

## 🗂️ Estrutura do projeto (resumida)

```
src/
├─ pages/               # Páginas completas da aplicação
├─ components/          # Componentes reutilizáveis
├─ css/                 # Estilos e temas
├─ utils/               # Funções auxiliares
├─ assets/              # Imagens e ícones
├─ App.jsx
└─ main.jsx
```

---

## 📄 Licença

Projeto desenvolvido para fins acadêmicos e demonstração de competência técnica.
