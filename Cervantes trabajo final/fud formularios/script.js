function guardarFormulario() {
    const datos = {
        // SECCIÓN 1: SOLICITANTE
        registro: document.querySelector(".numero-registro input").value,
        nombre: document.querySelectorAll(".input-largo")[0].value,
        dni: document.querySelector("input[maxlength='8']").value,
        domicilio: document.querySelectorAll(".input-largo")[1].value,
        telefono: document.querySelectorAll(".input-medio")[1].value,
        email: document.querySelector("input[type='email']").value,
        fecha: document.querySelectorAll("input[type='date']")[0].value,
        departamento: document.querySelectorAll(".input-medio")[2].value,
        provincia: document.querySelectorAll(".input-medio")[3].value,
        distrito: document.querySelectorAll(".input-medio")[4].value,

        // SECCIÓN 2: EN CALIDAD DE
        titular: document.getElementById("titular").checked,
        representante: document.getElementById("representante").checked,
        apoderado: document.getElementById("apoderado").checked,
        otro: document.getElementById("otro").checked ? document.querySelector("#otro + label + input").value : "",

        // SECCIÓN 3: ADMINISTRADO
        adminNombre: document.querySelectorAll(".input-largo")[2].value,
        adminRucDni: document.querySelectorAll(".input-medio")[5].value,
        adminDomicilio: document.querySelectorAll(".input-largo")[3].value,

        // SECCIÓN 4: TIPO DE SOLICITUD
        pedido: document.getElementById("pedido").checked,
        consulta: document.getElementById("consulta").checked,
        informacion: document.getElementById("informacion").checked,
        recurso: document.getElementById("recurso").checked,
        apelacion: document.getElementById("apelacion").checked,
        otros: document.getElementById("otros").checked ? document.querySelector("#otros + label + input").value : "",

        // SECCIÓN 5: DETALLE
        detalle: document.querySelector(".texto-area").value,

        // SECCIÓN 6: DOCUMENTOS ADJUNTOS
        dni_copia: document.getElementById("dni_copia").checked,
        poder: document.getElementById("poder").checked,
        documentos_sustento: document.getElementById("documentos_sustento").checked,
        otros_docs: document.getElementById("otros_docs").checked ? document.querySelector("#otros_docs + label + input").value : "",

        // SECCIÓN 7: INSTITUCIÓN
        fechaRecepcion: document.querySelectorAll("input[type='date']")[1].value,
        expediente: document.querySelectorAll(".input-medio")[6].value,
        observaciones: document.querySelectorAll(".input-largo")[4].value
    };

    // Guardar en localStorage
    localStorage.setItem("formularioFUT", JSON.stringify(datos));

    // Mostrar mensaje de éxito
    document.getElementById("mensaje").style.display = "block";
}


function mostrarFormulario() {
    const datos = JSON.parse(localStorage.getItem("formularioFUT"));
    if (!datos) {
        alert("No hay datos guardados todavía.");
        return;
    }

    let salida = `
        <h2>📋 Datos Guardados</h2>
        <table border="1" cellpadding="6" cellspacing="0" style="border-collapse: collapse; width:100%; font-size:14px;">
            <tr><th colspan="2">1. DATOS DEL SOLICITANTE</th></tr>
            <tr><td><strong>Nº Registro</strong></td><td>${datos.registro}</td></tr>
            <tr><td><strong>Apellidos y Nombres</strong></td><td>${datos.nombre}</td></tr>
            <tr><td><strong>DNI</strong></td><td>${datos.dni}</td></tr>
            <tr><td><strong>Domicilio</strong></td><td>${datos.domicilio}</td></tr>
            <tr><td><strong>Teléfono</strong></td><td>${datos.telefono}</td></tr>
            <tr><td><strong>Email</strong></td><td>${datos.email}</td></tr>
            <tr><td><strong>Fecha</strong></td><td>${datos.fecha}</td></tr>
            <tr><td><strong>Departamento</strong></td><td>${datos.departamento}</td></tr>
            <tr><td><strong>Provincia</strong></td><td>${datos.provincia}</td></tr>
            <tr><td><strong>Distrito</strong></td><td>${datos.distrito}</td></tr>

            <tr><th colspan="2">2. EN CALIDAD DE</th></tr>
            <tr><td colspan="2">
                ${datos.titular ? "✔ Titular<br>" : ""}
                ${datos.representante ? "✔ Representante Legal<br>" : ""}
                ${datos.apoderado ? "✔ Apoderado<br>" : ""}
                ${datos.otro ? "✔ Otro: " + datos.otro + "<br>" : ""}
            </td></tr>

            <tr><th colspan="2">3. DATOS DEL ADMINISTRADO</th></tr>
            <tr><td><strong>Nombre / Razón Social</strong></td><td>${datos.adminNombre}</td></tr>
            <tr><td><strong>RUC / DNI</strong></td><td>${datos.adminRucDni}</td></tr>
            <tr><td><strong>Domicilio</strong></td><td>${datos.adminDomicilio}</td></tr>

            <tr><th colspan="2">4. TIPO DE SOLICITUD</th></tr>
            <tr><td colspan="2">
                ${datos.pedido ? "✔ Petición de Gracia<br>" : ""}
                ${datos.consulta ? "✔ Consulta<br>" : ""}
                ${datos.informacion ? "✔ Solicitud de Información<br>" : ""}
                ${datos.recurso ? "✔ Recurso de Reconsideración<br>" : ""}
                ${datos.apelacion ? "✔ Recurso de Apelación<br>" : ""}
                ${datos.otros ? "✔ Otros: " + datos.otros + "<br>" : ""}
            </td></tr>

            <tr><th colspan="2">5. DETALLE DE LA SOLICITUD</th></tr>
            <tr><td colspan="2">${datos.detalle}</td></tr>

            <tr><th colspan="2">6. DOCUMENTOS ADJUNTOS</th></tr>
            <tr><td colspan="2">
                ${datos.dni_copia ? "✔ Copia del DNI<br>" : ""}
                ${datos.poder ? "✔ Poder<br>" : ""}
                ${datos.documentos_sustento ? "✔ Documentos de sustento<br>" : ""}
                ${datos.otros_docs ? "✔ Otros: " + datos.otros_docs + "<br>" : ""}
            </td></tr>

            <tr><th colspan="2">7. PARA USO DE LA INSTITUCIÓN</th></tr>
            <tr><td><strong>Fecha de recepción</strong></td><td>${datos.fechaRecepcion}</td></tr>
            <tr><td><strong>Expediente</strong></td><td>${datos.expediente}</td></tr>
            <tr><td><strong>Observaciones</strong></td><td>${datos.observaciones}</td></tr>
        </table>
    `;

    document.getElementById("datosGuardados").innerHTML = salida;
}
