function validarFormulario() {
    var nombre = document.getElementById("nombre").value;
    var email = document.getElementById("email").value;
    var mensaje = document.getElementById("mensaje");

    if (nombre === "" || email === "") {
        mensaje.innerHTML = "<p style='color:red;'>Por favor completa todos los campos.</p>";
        return false;
    }
    mensaje.innerHTML = "<p style='color:green;'>Formulario enviado correctamente.</p>";
    return true;
}
