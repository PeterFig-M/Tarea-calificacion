
document.getElementById("btnCalcular").addEventListener("click", calcularNota);
document.getElementById("btnLimpiar").addEventListener("click", limpiarFormulario);

document.getElementById("formNotas").addEventListener("submit", (e) => {
  e.preventDefault();
  calcularNota();
});



function calcularNota() {
  let n1 = document.getElementById("nota1").value.trim();
  let n2 = document.getElementById("nota2").value.trim();
  let n3 = document.getElementById("nota3").value.trim();

 

  
  if (n1 === "" || n2 === "" || n3 === "") {
    Swal.fire("Error", "Por favor, completa todos los campos.", "error");
    return;
  }
  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    Swal.fire("Error", "Las notas deben ser números válidos.", "error");
    return;
  }

  n1 = parseFloat(n1);
  n2 = parseFloat(n2);
  n3 = parseFloat(n3);
  if (n1 < 0 || n1 > 30) {
    Swal.fire("Error", "La nota del 1.er parcial debe estar entre 0 y 30.", "error");
    return;
  }
  if (n2 < 0 || n2 > 30) {
    Swal.fire("Error", "La nota del 2.º parcial debe estar entre 0 y 30.", "error");
    return;
  }
  if (n3 < 0 || n3 > 40) {
    Swal.fire("Error", "La nota del 3.er parcial debe estar entre 0 y 40.", "error");
    return;
  }

  const total = n1 + n2 + n3;
  document.getElementById("resultado").value = total;
  let msg = "";
  if (total <= 59) msg = "Reprobado";
  else if (total <= 79) msg = "Bueno";
  else if (total <= 89) msg = "Muy Bueno";
  else msg = "Sobresaliente"; 
  document.getElementById("mensaje").value = msg;

  Swal.fire("¡Cálculo exitoso!", `Tu nota final es ${total} - ${msg}`, "success");
}
function limpiarFormulario() {
  document.getElementById("formNotas").reset();
  document.getElementById("resultado").value = "";
  document.getElementById("mensaje").value = "";
}
