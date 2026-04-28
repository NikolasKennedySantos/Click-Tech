    const emailInput  = document.getElementById('email');
    const senhaInput  = document.getElementById('senha');
    const emailErr    = document.getElementById('emailErr');
    const senhaErr    = document.getElementById('senhaErr');
    const btnEntrar   = document.getElementById('btnEntrar');
    const togglePw    = document.getElementById('togglePw');
    const eyeIcon     = document.getElementById('eyeIcon');
    const toast       = document.getElementById('toast');
    const toastMsg    = document.getElementById('toastMsg');

    // eye icon SVGs
    const eyeOpen = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
    const eyeOff  = `<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`;

    togglePw.addEventListener('click', () => {
      const isPw = senhaInput.type === 'password';
      senhaInput.type = isPw ? 'text' : 'password';
      eyeIcon.innerHTML = isPw ? eyeOff : eyeOpen;
    });

    function showToast(msg, icon = '✅') {
      document.querySelector('.toast-icon').textContent = icon;
      toastMsg.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3200);
    }

    function validate() {
      let ok = true;
      const emailVal = emailInput.value.trim();
      const senhaVal = senhaInput.value;

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        emailInput.classList.add('error');
        emailErr.classList.add('show');
        ok = false;
      } else {
        emailInput.classList.remove('error');
        emailErr.classList.remove('show');
      }

      if (!senhaVal) {
        senhaInput.classList.add('error');
        senhaErr.classList.add('show');
        ok = false;
      } else {
        senhaInput.classList.remove('error');
        senhaErr.classList.remove('show');
      }

      return ok;
    }

btnEntrar.addEventListener('click', () => {

  if (!validate()) return;

  btnEntrar.classList.add('loading');

  setTimeout(() => {

    btnEntrar.classList.remove('loading');

    // Pegando valores digitados
    const emailDigitado =
      emailInput.value.trim();

    const senhaDigitada =
      senhaInput.value;

    // Buscar técnicos salvos
    const tecnicos =
      JSON.parse(localStorage.getItem("tecnicos")) || [];

    // Verificar se existe usuário
    const tecnicoEncontrado =
      tecnicos.find(t =>
        t.email === emailDigitado &&
        t.senha === senhaDigitada
      );

    if (tecnicoEncontrado) {

      showToast(
        "Login realizado com sucesso!",
        "✅"
      );

      // Salvar sessão do técnico
      localStorage.setItem(
        "tecnicoLogado",
        JSON.stringify(tecnicoEncontrado)
      );

      // Redirecionar para dashboard
      setTimeout(() => {

        window.location.href =
          "technical-dash.html";

      }, 1200);

    } else {

      showToast(
        "Email ou senha inválidos!",
        "❌"
      );

    }

  }, 1800);

});

    // clear error on type
    emailInput.addEventListener('input', () => {
      emailInput.classList.remove('error');
      emailErr.classList.remove('show');
    });
    senhaInput.addEventListener('input', () => {
      senhaInput.classList.remove('error');
      senhaErr.classList.remove('show');
    });

    // Seletores
const abrirCadastro = document.getElementById("abrirCadastroTec");
const voltarLogin = document.getElementById("voltarLogin");

const cardLogin = document.querySelector(".card:not(.cadastro-tecnico)");
const cardCadastro = document.getElementById("cadastroTecnico");

// Mostrar cadastro
abrirCadastro.addEventListener("click", (e) => {
  e.preventDefault();

  cardLogin.style.display = "none";
  cardCadastro.style.display = "block";
});

// Voltar login
voltarLogin.addEventListener("click", (e) => {
  e.preventDefault();

  cardCadastro.style.display = "none";
  cardLogin.style.display = "block";
});

// ===============================
// CADASTRO DE TÉCNICO
// ===============================

// Carregar técnicos do localStorage
let tecnicos =
  JSON.parse(localStorage.getItem("tecnicos")) || [];

document
  .getElementById("btnCadastrarTec")
  .addEventListener("click", cadastrarTecnico);

function cadastrarTecnico() {

  // Pegando valores
  const nome =
    document.getElementById("tecNome").value.trim();

  const cpf =
    document.getElementById("tecCpf").value.trim();

  const telefone =
    document.getElementById("tecTelefone").value.trim();

  const especialidade =
    document.getElementById("tecEspecialidade").value;

  const cidade =
    document.getElementById("tecCidade").value.trim();

  const email =
    document.getElementById("tecEmail").value.trim();

  const senha =
    document.getElementById("tecSenha").value;

  const confirmarSenha =
    document.getElementById("tecConfirmarSenha").value;

  // =========================
  // VALIDAÇÕES
  // =========================

  if (
    !nome ||
    !cpf ||
    !telefone ||
    !especialidade ||
    !cidade ||
    !email ||
    !senha ||
    !confirmarSenha
  ) {
    showToast("Preencha todos os campos!", "⚠️");
    return;
  }

  // Senhas iguais
  if (senha !== confirmarSenha) {
    showToast("As senhas não coincidem!", "❌");
    return;
  }

  // Verificar email duplicado
  const emailExiste =
    tecnicos.find(t => t.email === email);

  if (emailExiste) {
    showToast("Este email já está cadastrado!", "⚠️");
    return;
  }

  // Criando objeto técnico
  const tecnico = {
    nome,
    cpf,
    telefone,
    especialidade,
    cidade,
    email,
    senha
  };

  // Adiciona ao array
  tecnicos.push(tecnico);

  // Salva no localStorage
  localStorage.setItem(
    "tecnicos",
    JSON.stringify(tecnicos)
  );

  console.log("Técnicos cadastrados:");
  console.log(tecnicos);

  // Mostrar mensagem
  showToast(
    "Cadastro realizado com sucesso!",
    "✅"
  );

  // Limpar campos
  document.getElementById("tecNome").value = "";
  document.getElementById("tecCpf").value = "";
  document.getElementById("tecTelefone").value = "";
  document.getElementById("tecEspecialidade").value = "";
  document.getElementById("tecCidade").value = "";
  document.getElementById("tecEmail").value = "";
  document.getElementById("tecSenha").value = "";
  document.getElementById("tecConfirmarSenha").value = "";

  // Redirecionar para login
  setTimeout(() => {

    // Se login for outra página:
    window.location.href =
      "technical-login.html";

    // Se login for na mesma página:
    // cardCadastro.style.display = "none";
    // cardLogin.style.display = "block";

  }, 2000);
}

