(function () {
    const usuari = sessionStorage.getItem("usuari");
    const pagina = window.location.pathname.split("/").pop() || "inici.html";
    const esAdmin = usuari === "admin";
    const esVisitant = !usuari || usuari === "visitant";

    if (pagina === "comandes.html" && !esAdmin) {
        window.location.replace(usuari ? "inici.html" : "login.html");
        return;
    }

    document.addEventListener("DOMContentLoaded", function () {
        const menu = document.querySelector(".menu");
        const boto = document.querySelector(".sortir");

        if (esAdmin && menu) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "comandes.html";
            a.textContent = "Comandes";
            if (pagina === "comandes.html") {
                a.classList.add("actiu");
            }
            li.appendChild(a);
            menu.appendChild(li);
        }

        if (boto) {
            if (esVisitant) {
                boto.textContent = "Inicia sessió";
            } else {
                boto.textContent = "Surt (" + usuari + ")";
            }

            boto.addEventListener("click", function (event) {
                event.preventDefault();
                sessionStorage.removeItem("usuari");
                window.location.href = "login.html";
            });
        }
    });
})();
