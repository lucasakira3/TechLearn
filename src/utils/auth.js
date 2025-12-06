// src/utils/auth.js
// Utilitários simples de autenticação usando localStorage / sessionStorage
// Para projeto de faculdade (mock). NÃO usar em produção.

const LS_USERS_KEY = "gs2_users"; // armazena todos os usuários
const LS_PENDING_VERIFY = "gs2_pending_verify"; // e-mail pendente de verificação
const LS_SESSION_KEY = "gs2_session"; // email salvo para "lembrar sessão" (persistente)

/** helpers básicos */
export function readUsers() {
  try {
    const raw = localStorage.getItem(LS_USERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.warn("Erro lendo users do localStorage", e);
    return {};
  }
}

export function writeUsers(users) {
  try {
    localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
  } catch (e) {
    console.warn("Erro salvando users no localStorage", e);
  }
}

/** (mock) hashing de senha — só para não salvar texto plano visível */
function hashPassword(pwd) {
  // Mock: base64 + salt simples — aceitável apenas para trabalho acadêmico
  try {
    const salt = "gs2_salt_v1";
    return btoa(`${salt}:${pwd}`);
  } catch {
    return pwd;
  }
}

/** Registra usuário. Retorna { ok: boolean, message: string } */
export function registerUser({ nome, email, senha }) {
  if (!nome || !email || !senha) return { ok: false, message: "Preencha todos os campos." };

  // valida email simples
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return { ok: false, message: "E-mail inválido." };

  const users = readUsers();
  const key = email.toLowerCase();

  if (users[key]) return { ok: false, message: "E-mail já cadastrado." };
  if (senha.length < 6) return { ok: false, message: "Senha deve ter ao menos 6 caracteres." };

  users[key] = {
    nome: nome.trim(),
    email: key,
    senhaHash: hashPassword(senha),
    bio: "",
    avatar: "", // dataURL ou URL
    xpTotal: 0,
    cursosAtivos: [],
    cursosConcluidos: [],
    ultimaAula: [],
    createdAt: new Date().toISOString(),
    verified: false, // confirmação de e-mail (mock)
  };

  writeUsers(users);

  // Simula envio de e-mail de verificação (mock)
  try {
    localStorage.setItem(LS_PENDING_VERIFY, key);
  } catch (e) { /* ignore */ }

  return { ok: true, message: `Cadastro realizado! Enviamos um e-mail de confirmação para ${email} (simulado).` };
}

/** Tenta logar. remember = boolean -> se true usa localStorage (persistente), se false usa sessionStorage (dura só enquanto aba aberta) */
export function loginUser({ email, senha, remember = false }) {
  const users = readUsers();
  const key = (email || "").toLowerCase();
  const user = users[key];
  if (!user) return { ok: false, message: "E-mail não cadastrado." };

  const hash = hashPassword(senha);
  if (hash !== user.senhaHash) return { ok: false, message: "Senha incorreta." };

  // (Opcional) se email não verificado, podemos informar
  if (!user.verified) {
    // mas permitimos login mesmo se não verificado — ajuste se quiser bloquear
    // return { ok: false, message: "E-mail não verificado." };
  }

  // salva sessão
  if (remember) {
    try {
      localStorage.setItem(LS_SESSION_KEY, key);
    } catch (e) { /* ignore */ }
  } else {
    try {
      sessionStorage.setItem(LS_SESSION_KEY, key);
    } catch (e) { /* ignore */ }
  }

  return { ok: true, message: "Login bem-sucedido.", user: { ...user } };
}

/** Retorna email do usuário logado (se houver) — verifica sessionStorage antes de localStorage */
export function getSessionUserEmail() {
  try {
    return sessionStorage.getItem(LS_SESSION_KEY) || localStorage.getItem(LS_SESSION_KEY);
  } catch (e) {
    return null;
  }
}

/** Retorna usuário completo do session (ou null) */
export function getSessionUser() {
  const email = getSessionUserEmail();
  if (!email) return null;
  const users = readUsers();
  return users[email] ? { ...users[email] } : null;
}

/** Faz logout (remove sessão) */
export function logout() {
  try {
    sessionStorage.removeItem(LS_SESSION_KEY);
    localStorage.removeItem(LS_SESSION_KEY);
  } catch (e) {}
}

/** Atualiza dados de um usuário (presume que o email existe) */
export function updateUser(email, updates = {}) {
  const key = (email || "").toLowerCase();
  const users = readUsers();
  if (!users[key]) return { ok: false, message: "Usuário não encontrado." };

  users[key] = {
    ...users[key],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  writeUsers(users);
  return { ok: true, user: users[key] };
}

/** Deleta usuário (retorna {ok, message}) */
export function deleteUser(email) {
  const key = (email || "").toLowerCase();
  const users = readUsers();
  if (!users[key]) return { ok: false, message: "Usuário não encontrado." };
  delete users[key];
  writeUsers(users);
  // remover sessão caso seja o mesmo
  const sess = getSessionUserEmail();
  if (sess === key) logout();
  return { ok: true, message: "Usuário removido." };
}

/** Recuperar senha (mock) — não envia e-mail real, apenas verifica existência */
export function requestPasswordReset(email) {
  const key = (email || "").toLowerCase();
  const users = readUsers();
  if (!users[key]) return { ok: false, message: "E-mail não cadastrado." };
  // Simula envio
  try {
    localStorage.setItem("gs2_reset_request", JSON.stringify({ email: key, at: new Date().toISOString() }));
  } catch (e) {}
  return { ok: true, message: "Enviamos um link de recuperação para o seu e-mail (simulado)." };
}

/** Marca email como verificado (mock) */
export function confirmEmailMock(email) {
  const key = (email || "").toLowerCase();
  const users = readUsers();
  if (!users[key]) return { ok: false, message: "Usuário não encontrado." };
  users[key].verified = true;
  writeUsers(users);
  try { localStorage.removeItem(LS_PENDING_VERIFY); } catch {}
  return { ok: true, message: "E-mail verificado (simulado)." };
}
