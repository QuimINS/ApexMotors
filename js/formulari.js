(function () {
    const TIPUS = {
        reserva: { titol: "RESERVA LA MOTO", boto: "Confirma la reserva", ok: "Reserva feta correctament!" },
        compra:  { titol: "COMPRA LA MOTO",  boto: "Confirma la compra",  ok: "Compra feta correctament!" },
        prova:   { titol: "PROVA LA MOTO",   boto: "Confirma la prova",   ok: "Prova sol·licitada correctament!" }
    };

    const params = new URLSearchParams(window.location.search);
    const tipus = params.get("tipus");
    const moto = trobaMoto(params.get("id"));

    if (!TIPUS[tipus] || !moto) {
        window.location.replace("cataleg.html");
        return;
    }

    const form = document.getElementById("formulari");
    const missatge = document.getElementById("missatge");
    const confirma = document.getElementById("confirma");

    document.getElementById("titol").textContent = TIPUS[tipus].titol;
    document.getElementById("model").textContent = nomMoto(moto);
    confirma.textContent = TIPUS[tipus].boto;
    document.title = "Apex Motors · " + TIPUS[tipus].titol;

    if (tipus === "prova") {
        document.getElementById("campData").classList.remove("amagat");
        document.getElementById("data").min = avuiISO();
    }

    function avuiISO() {
        const d = new Date();
        return d.getFullYear() + "-" +
            String(d.getMonth() + 1).padStart(2, "0") + "-" +
            String(d.getDate()).padStart(2, "0");
    }

    function documentValid(doc) {
        const lletres = "TRWAGMYFPDXBNJZSQVHLCKE";
        doc = doc.toUpperCase();
        if (/^[0-9]{8}[A-Z]$/.test(doc)) {
            return lletres[parseInt(doc.slice(0, 8), 10) % 23] === doc[8];
        }
        if (/^[XYZ][0-9]{7}[A-Z]$/.test(doc)) {
            const num = "XYZ".indexOf(doc[0]) + doc.slice(1, 8);
            return lletres[parseInt(num, 10) % 23] === doc[8];
        }
        return false;
    }

    function mostrar(text, classe) {
        missatge.textContent = text;
        missatge.className = classe;
    }

    function sensesStock() {
        return tipus !== "prova" && stockDisponible(moto) <= 0;
    }

    if (sensesStock()) {
        mostrar("Aquest model està esgotat.", "error");
        confirma.disabled = true;
    }

    function validar(d) {
        if (d.nom === "") return { camp: "nom", text: "Introdueix el nom" };
        if (d.cognoms === "") return { camp: "cognoms", text: "Introdueix els cognoms" };
        if (!documentValid(d.dni)) return { camp: "dni", text: "DNI/NIE no vàlid (comprova la lletra)" };
        if (!/^[0-9]{9}$/.test(d.telefon)) return { camp: "telefon", text: "El telèfon ha de tenir 9 xifres" };
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correu)) return { camp: "correu", text: "Correu electrònic no vàlid" };
        if (tipus === "prova") {
            if (d.data === "") return { camp: "data", text: "Tria una data per a la prova" };
            if (d.data < avuiISO()) return { camp: "data", text: "La data no pot ser anterior a avui" };
        }
        if (!d.consentiment) return { camp: "consentiment", text: "Has d'acceptar la política de privadesa" };
        return null;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        form.querySelectorAll("input").forEach(function (i) { i.classList.remove("invalid"); });

        if (sensesStock()) {
            mostrar("Aquest model està esgotat.", "error");
            return;
        }

        const d = {
            nom: document.getElementById("nom").value.trim(),
            cognoms: document.getElementById("cognoms").value.trim(),
            dni: document.getElementById("dni").value.trim().toUpperCase(),
            telefon: document.getElementById("telefon").value.trim(),
            correu: document.getElementById("correu").value.trim(),
            data: tipus === "prova" ? document.getElementById("data").value : "",
            consentiment: document.getElementById("consentiment").checked
        };

        const error = validar(d);
        if (error) {
            document.getElementById(error.camp).classList.add("invalid");
            mostrar(error.text, "error");
            return;
        }

        const registres = carregarRegistres();
        registres.push({
            marca: Date.now(),
            hora: new Date().toLocaleTimeString("ca-ES", { hour: "2-digit", minute: "2-digit" }),
            tipus: tipus,
            estat: "activa",
            modelId: moto.id,
            model: nomMoto(moto),
            client: d.nom + " " + d.cognoms,
            dni: d.dni,
            telefon: d.telefon,
            correu: d.correu,
            data: d.data,
            consentiment: true
        });
        guardarRegistres(registres);

        mostrar(TIPUS[tipus].ok, "exit");
        confirma.disabled = true;
        setTimeout(function () { window.location.href = "cataleg.html"; }, 1500);
    });

    document.getElementById("cancela").addEventListener("click", function () {
        window.location.href = "cataleg.html";
    });
})();
