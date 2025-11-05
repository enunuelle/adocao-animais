document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cadastroForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const campos = form.querySelectorAll("input[required]");
    let valido = true;

    campos.forEach((campo) => {
      if (!campo.value.trim()) {
        campo.style.borderColor = "red";
        valido = false;
      } else {
        campo.style.borderColor = "#ccc";
      }
    });

    if (valido) {
      alert("Cadastro enviado com sucesso!");
      form.reset();
    } else {
      alert("Por favor, preencha todos os campos obrigatórios.");
    }
  });
});
