// ===== MENU MOBILE =====
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

// ===== FORMULÁRIO: WHATSAPP =====
const btnWhatsApp = document.getElementById("btn-whatsapp");
if (btnWhatsApp) {
  btnWhatsApp.addEventListener("click", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {
      alert("Por favor, preencha todos os campos antes de enviar.");
      return;
    }

    const texto = `Olá, meu nome é ${nome} (${email}):\n${mensagem}`;
    const url = `https://wa.me/5599999999999?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
  });
}

// ===== FORMULÁRIO: EMAIL =====
const btnEmail = document.getElementById("btn-email");
if (btnEmail) {
  btnEmail.addEventListener("click", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {
      alert("Por favor, preencha todos os campos antes de enviar.");
      return;
    }

    const assunto = `Contato de ${nome}`;
    const corpo = `Nome: ${nome}\nEmail: ${email}\n\nMensagem:\n${mensagem}`;
    window.location.href = `mailto:seuemail@dominio.com?subject=${encodeURIComponent(
      assunto
    )}&body=${encodeURIComponent(corpo)}`;
  });
}
