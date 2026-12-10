// prova.js · tria de model per a la prova

(function () {
    const select = document.getElementById("model");
    const missatge = document.getElementById("missatge");

    const buit = document.createElement("option");
    buit.value = "";
    buit.textContent = "Tria un model...";
    select.appendChild(buit);

    MOTOS.forEach(function (m) {
        const o = document.createElement("option");
        o.value = m.id;
        o.textContent = nomMoto(m);
        select.appendChild(o);
    });

    // Permet arribar amb un model ja triat: prova.html?id=R7
    const previ = new URLSearchParams(window.location.search).get("id");
    if (previ && trobaMoto(previ)) select.value = previ;

    document.getElementById("prova").addEventListener("submit", function (event) {
        event.preventDefault();
        select.classList.remove("invalid");

        if (select.value === "") {
            select.classList.add("invalid");
            missatge.textContent = "Tria un model per continuar";
            missatge.className = "error";
            return;
        }
        window.location.href = "formulari.html?tipus=prova&id=" + select.value;
    });
})();
