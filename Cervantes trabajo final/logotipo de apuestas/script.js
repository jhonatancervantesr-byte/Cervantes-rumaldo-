document.addEventListener("DOMContentLoaded", () => {
    // 1. Funcionalidad para expandir/cerrar beneficios
    const expandButtons = document.querySelectorAll(".expand-btn");

    expandButtons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.parentElement;

            if (card.classList.contains("expanded")) {
                // Si ya está expandido, lo cerramos
                card.classList.remove("expanded");
                card.querySelector("p")?.remove();
            } else {
                // Expandir
                card.classList.add("expanded");

                const extraInfo = document.createElement("p");
                extraInfo.classList.add("extra-info");

                const title = card.querySelector("h3").innerText;

                if (title === "Descuentos y Promos") {
                    extraInfo.innerText = "Obtén descuentos exclusivos en productos seleccionados cada mes.";
                } else if (title === "Merch exclusivo") {
                    extraInfo.innerText = "Accede a artículos oficiales y limitados de Jorgito Luna.";
                } else if (title === "Experiencias VIP") {
                    extraInfo.innerText = "Participa en sorteos y vive experiencias únicas en eventos especiales.";
                }

                card.appendChild(extraInfo);
            }
        });
    });

    // 2. Botón de "Suscribirme" en la sección Hero
    const suscribeBtn = document.querySelector(".cta-button");
    if (suscribeBtn) {
        suscribeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            alert("🎉 ¡Gracias por suscribirte a MI BUENA SUERTE con Jorgito Luna!");
        });
    }

    // 3. Botón "¡Suscribirme ya!" en la sección de confianza
    const quickSuscribeBtn = document.querySelector(".btn-gradient");
    if (quickSuscribeBtn) {
        quickSuscribeBtn.addEventListener("click", () => {
            alert("🚀 Suscripción rápida realizada con éxito.");
        });
    }

    // 4. Botón "Iniciar sesión"
    const loginBtn = document.querySelector(".login-btn");
    if (loginBtn) {
        loginBtn.addEventListener("click", (e) => {
            e.preventDefault();

            // Crear modal
            const modal = document.createElement("div");
            modal.classList.add("modal");
            modal.innerHTML = `
                <div class="modal-content">
                    <h2>Iniciar sesión</h2>
                    <input type="text" placeholder="Usuario">
                    <input type="password" placeholder="Contraseña">
                    <button id="loginConfirm">Entrar</button>
                    <button id="closeModal">Cerrar</button>
                </div>
            `;
            document.body.appendChild(modal);

            // Cerrar modal
            modal.querySelector("#closeModal").addEventListener("click", () => {
                modal.remove();
            });

            // Confirmar login
            modal.querySelector("#loginConfirm").addEventListener("click", () => {
                alert("🔑 Sesión iniciada correctamente.");
                modal.remove();
            });
        });
    }
});
