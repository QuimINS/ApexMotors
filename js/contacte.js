document.getElementById("contacte").addEventListener("submit", function (event) {
    event.preventDefault();

    const camps = ["nom", "correu", "text"].map(function (id) { return document.getElementById(id); });
    const missatge = document.getElementById("missatge");
    const consentiment = document.getElementById("consentiment");
    camps.concat(consentiment).forEach(function (c) { c.classList.remove("invalid"); });

    const nom = camps[0].value.trim();
    const correu = camps[1].value.trim();
    const text = camps[2].value.trim();

    function error(camp, msg) {
        camp.classList.add("invalid");
        missatge.textContent = msg;
        missatge.className = "error";
    }

    if (nom === "") return error(camps[0], "Introdueix el teu nom");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correu)) return error(camps[1], "Correu electrònic no vàlid");
    if (text.length < 10) return error(camps[2], "El missatge ha de tenir almenys 10 caràcters");

    if (!consentiment.checked) return error(consentiment, "Has d'acceptar la política de privadesa");

    const missatges = carregar("missatges", []);
    missatges.push({
        hora: new Date().toLocaleTimeString("ca-ES", { hour: "2-digit", minute: "2-digit" }),
        nom: nom, correu: correu, text: text
    });
    localStorage.setItem("missatges", JSON.stringify(missatges));

    missatge.textContent = "Missatge enviat! Et respondrem aviat.";
    missatge.className = "exit";
    this.reset();
});
