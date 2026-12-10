const ETIQUETA = { reserva: "Reserva", compra: "Compra", prova: "Prova" };

function cel(text) {
    const td = document.createElement("td");
    td.textContent = text;
    return td;
}

function boto(text, classe, accio) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "boto " + classe;
    b.textContent = text;
    b.addEventListener("click", accio);
    return b;
}

function filaBuida(tbody, columnes, text) {
    const tr = document.createElement("tr");
    const td = cel(text);
    td.colSpan = columnes;
    td.className = "buit";
    tr.appendChild(td);
    tbody.appendChild(tr);
}

function cancelaReserva(marca) {
    const tots = carregarRegistres();
    const r = tots.find(function (x) { return x.marca === marca; });
    if (r) {
        r.estat = "cancel·lada";
        guardarRegistres(tots);
    }
    pinta();
}

function pinta() {
    const registres = carregarRegistres();
    const tStock = document.getElementById("taulaStock");
    const tReserves = document.getElementById("taulaReserves");
    const tHistorial = document.getElementById("taulaHistorial");
    tStock.innerHTML = "";
    tReserves.innerHTML = "";
    tHistorial.innerHTML = "";

    let kStock = 0, kReserves = 0, kVendes = 0, kProves = 0;

    MOTOS.forEach(function (m) {
        const c = comptes(m.id);
        const stock = stockDisponible(m);
        kStock += stock;
        kReserves += c.reserves;
        kVendes += c.vendes;
        kProves += c.proves;

        const tr = document.createElement("tr");
        tr.appendChild(cel(nomMoto(m)));
        tr.appendChild(cel(stock));
        tr.appendChild(cel(c.reserves));
        tr.appendChild(cel(c.vendes));

        const td = document.createElement("td");
        const qty = document.createElement("input");
        qty.type = "number";
        qty.min = "1";
        qty.value = "1";
        qty.className = "qty";
        td.appendChild(qty);
        td.appendChild(boto("Demana", "boto-camps", function () {
            const n = parseInt(qty.value, 10);
            if (n >= 1) {
                afegirReposicio(m.id, n);
                pinta();
            }
        }));
        tr.appendChild(td);
        tStock.appendChild(tr);
    });

    document.getElementById("kStock").textContent = kStock;
    document.getElementById("kReserves").textContent = kReserves;
    document.getElementById("kVendes").textContent = kVendes;
    document.getElementById("kProves").textContent = kProves;

    const reserves = registres.filter(function (r) { return r.tipus === "reserva" && r.estat === "activa"; });
    if (reserves.length === 0) {
        filaBuida(tReserves, 5, "No hi ha reserves actives");
    }
    reserves.forEach(function (r, i) {
        const tr = document.createElement("tr");
        tr.appendChild(cel(i + 1));
        tr.appendChild(cel(r.model));
        tr.appendChild(cel(r.client));
        tr.appendChild(cel(r.correu));
        const td = document.createElement("td");
        td.appendChild(boto("Cancel·la", "boto-contorn", function () { cancelaReserva(r.marca); }));
        tr.appendChild(td);
        tReserves.appendChild(tr);
    });

    if (registres.length === 0) {
        filaBuida(tHistorial, 4, "Encara no hi ha activitat");
    }
    registres.slice().reverse().forEach(function (r) {
        const tr = document.createElement("tr");
        let tipus = ETIQUETA[r.tipus] || r.tipus;
        if (r.estat === "cancel·lada") tipus += " (cancel·lada)";
        tr.appendChild(cel(r.hora));
        tr.appendChild(cel(tipus));
        tr.appendChild(cel(r.model));
        tr.appendChild(cel(r.client));
        tHistorial.appendChild(tr);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    pinta();
    document.getElementById("reinicia").addEventListener("click", function () {
        if (confirm("Segur que vols esborrar totes les reserves, vendes i reposicions?")) {
            localStorage.removeItem("registres");
            localStorage.removeItem("reposicions");
            pinta();
        }
    });
});

window.addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });
window.addEventListener("storage", function () { pinta(); });
