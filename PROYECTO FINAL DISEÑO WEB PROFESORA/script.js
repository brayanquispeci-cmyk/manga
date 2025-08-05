function validarLogin() {
  const user = document.getElementById("usuario").value;
  const pass = document.getElementById("contrasena").value;
  const mensaje = document.getElementById("mensaje-error");

  if (user === "admin" && pass === "1234") {
    mensaje.textContent = "Login exitoso";
    mensaje.style.color = "#00ff88";
  } else {
    mensaje.textContent = "Usuario o contraseña incorrectos";
    return false;
  }
  return false; // evita recarga
}
