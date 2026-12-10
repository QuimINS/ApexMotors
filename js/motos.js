const MOTOS = [
    { id: "G1",       marca: "Zontes",  model: "G1 125 X",        cv: 15,  cc: 125,  carnet: "A1", stock: 6, img: "G1.jpeg" },
    { id: "RS660",    marca: "Aprilia", model: "RS 660",          cv: 100, cc: 659,  carnet: "A2", stock: 5, img: "rs660.jpeg" },
    { id: "R7",       marca: "Yamaha",  model: "R7",              cv: 73,  cc: 689,  carnet: "A2", stock: 7, img: "r7.jpeg" },
    { id: "CB500F",   marca: "Honda",   model: "CB500F",          cv: 47,  cc: 471,  carnet: "A2", stock: 6, img: "cbf.jpeg" },
    { id: "CBR500R",  marca: "Honda",   model: "CBR500R",         cv: 47,  cc: 471,  carnet: "A2", stock: 2, img: "cbr500.jpeg" },
    { id: "CBR1000",  marca: "Honda",   model: "CBR1000RR-R SP",  cv: 217, cc: 1000, carnet: "A",  stock: 2, img: "cbr.jpeg" }
];

function nomMoto(m) {
    return m.marca + " " + m.model;
}

function trobaMoto(id) {
    return MOTOS.find(function (m) { return m.id === id; });
}

function carregar(clau, defecte) {
    try {
        return JSON.parse(localStorage.getItem(clau)) || defecte;
    } catch (e) {
        return defecte;
    }
}

function carregarRegistres() {
    return carregar("registres", []);
}

function guardarRegistres(registres) {
    localStorage.setItem("registres", JSON.stringify(registres));
}

function carregarReposicions() {
    return carregar("reposicions", {});
}

function afegirReposicio(id, quantitat) {
    const r = carregarReposicions();
    r[id] = (r[id] || 0) + quantitat;
    localStorage.setItem("reposicions", JSON.stringify(r));
}

function comptes(id) {
    const r = carregarRegistres().filter(function (x) { return x.modelId === id; });
    return {
        reserves: r.filter(function (x) { return x.tipus === "reserva" && x.estat === "activa"; }).length,
        vendes: r.filter(function (x) { return x.tipus === "compra"; }).length,
        proves: r.filter(function (x) { return x.tipus === "prova"; }).length
    };
}

function stockDisponible(m) {
    const c = comptes(m.id);
    return m.stock + (carregarReposicions()[m.id] || 0) - c.reserves - c.vendes;
}
