// Cambiar tema entre claro y oscuro con transición visual
function JCR_cambiarTema() {
  document.body.classList.toggle('JCR_tema_oscuro');
  document.body.classList.toggle('JCR_tema_claro');
}

// Simular validación con clase .JCR_error
function JCR_enviarFormulario() {
  let nombre = document.getElementById("JCR_nombre");
  let email = document.getElementById("JCR_email");

  if (nombre.value === "" || email.value === "") {
    nombre.classList.add("JCR_error");
    email.classList.add("JCR_error");
    alert("Por favor completa todos los campos (JCR).");
  } else {
    nombre.classList.remove("JCR_error");
    email.classList.remove("JCR_error");
    alert("Formulario enviado correctamente ✅ (JCR)");
  }
}
