/* =============================================================
   Portfólio — Gabriel Cavalieri
   JavaScript puro: menu mobile, tema, validação de formulário
   ============================================================= */

// Atualiza o ano automaticamente no rodapé (presente em todas as páginas)
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Menu mobile (hamburguer) ---------- */
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Fecha o menu ao clicar em qualquer link (útil em telas pequenas)
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

/* ---------- Alternância de tema claro/escuro ---------- */
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

// Aplica tema salvo ao carregar a página
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

/* ---------- Validação e envio simulado do formulário ---------- */
const form = document.getElementById("contactForm");
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");

// Função auxiliar: exibe erro em um campo específico
function showError(fieldName, message) {
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  const input = document.getElementById(fieldName);
  errorEl.textContent = message;
  input.parentElement.classList.add("has-error");
}

// Função auxiliar: limpa erros
function clearErrors() {
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
  document.querySelectorAll(".field").forEach((el) => el.classList.remove("has-error"));
}

// Regex simples para validar formato de e-mail
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (form) {
  form.addEventListener("submit", (e) => {
  e.preventDefault(); // Impede o envio real do formulário
  clearErrors();

  const nome = form.nome.value.trim();
  const email = form.email.value.trim();
  const mensagem = form.mensagem.value.trim();
  let valid = true;

  // Valida cada campo
  if (!nome) {
    showError("nome", "Por favor, informe seu nome.");
    valid = false;
  }
  if (!email) {
    showError("email", "Por favor, informe seu e-mail.");
    valid = false;
  } else if (!emailRegex.test(email)) {
    showError("email", "Formato de e-mail inválido.");
    valid = false;
  }
  if (!mensagem) {
    showError("mensagem", "A mensagem não pode estar vazia.");
    valid = false;
  }

  if (!valid) return;

  // Simula o envio: limpa o formulário e mostra modal de confirmação
  form.reset();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  });
}

// Fecha o modal ao clicar no botão "Fechar" ou fora do conteúdo
if (modalClose) modalClose.addEventListener("click", closeModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}