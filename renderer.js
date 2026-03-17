document.getElementById("guardarbtn").addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value;
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (!nombre || !peso || !altura) {
        document.getElementById("resultado").textContent = "Completa todos los campos";
        return;
    }

    const imc = peso / (altura * altura);

    const datos = { nombre, peso, altura, imc };

    window.api.guardarDatos(datos);

    document.getElementById("resultado").textContent =
        `${nombre}, tu IMC es: ${imc.toFixed(2)}`;

    cargarHistorial();
});

async function cargarHistorial() {
    const lista = document.getElementById("historial");
    lista.innerHTML = "";

    const historial = await window.api.obtenerHistorial();

    historial.forEach(dato => {
        const li = document.createElement("li");

        let clase = "";
        if (dato.imc < 18.5) clase = "bajo";
        else if (dato.imc < 25) clase = "normal";
        else if (dato.imc < 30) clase = "sobrepeso";
        else clase = "obesidad";

        li.textContent = `${dato.nombre} - IMC: ${dato.imc.toFixed(2)}`;
        li.classList.add(clase);

        lista.appendChild(li);
    });
}
cargarHistorial();