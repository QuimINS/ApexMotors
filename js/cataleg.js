function targetaHTML(m, nivell) {
    nivell = nivell || "h3";
    const stock = stockDisponible(m);
    const hiHa = stock > 0;
    const text = hiHa ? stock + " en stock" : "Esgotat";
    const classeStock = hiHa ? "stock" : "stock esgotat";
    const bloc = hiHa ? "" : " desactivat";
    const url = function (tipus) {
        return "formulari.html?tipus=" + tipus + "&id=" + m.id;
    };

    return '<article class="targeta">' +
        '<div class="foto"><img src="img/' + m.img + '" alt="' + nomMoto(m) + '"></div>' +
        '<span class="marca">' + m.marca + '</span>' +
        '<' + nivell + '>' + m.model + '</' + nivell + '>' +
        '<p class="dades">' + m.cv + ' CV · ' + m.cc + ' cc · ' + m.carnet + '</p>' +
        '<p class="' + classeStock + '">' + text + '</p>' +
        '<div class="botons">' +
            '<a href="' + url("reserva") + '" class="boto boto-accent' + bloc + '">Reserva</a>' +
            '<a href="' + url("prova") + '" class="boto boto-camps">Prova</a>' +
            '<a href="' + url("compra") + '" class="boto boto-contorn' + bloc + '">Compra</a>' +
        '</div>' +
    '</article>';
}

function jsonLdCataleg(llista) {
    const origen = location.href.replace(/[^\/]*$/, "");
    const dades = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": llista.map(function (m, i) {
            return {
                "@type": "ListItem",
                "position": i + 1,
                "item": {
                    "@type": "Product",
                    "name": nomMoto(m),
                    "sku": m.id,
                    "brand": { "@type": "Brand", "name": m.marca },
                    "image": origen + "img/" + m.img,
                    "description": m.cv + " CV, " + m.cc + " cc, carnet " + m.carnet,
                    "offers": {
                        "@type": "Offer",
                        "availability": stockDisponible(m) > 0
                            ? "https://schema.org/InStock"
                            : "https://schema.org/OutOfStock"
                    }
                }
            };
        })
    };
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = JSON.stringify(dades);
    document.head.appendChild(el);
}

document.addEventListener("DOMContentLoaded", function () {
    const graella = document.getElementById("graella");
    if (!graella) return;

    const ids = graella.dataset.ids ? graella.dataset.ids.split(",") : null;
    const llista = ids ? ids.map(trobaMoto) : MOTOS;
    const nivell = ids ? "h3" : "h2";

    graella.innerHTML = llista.map(function (m) { return targetaHTML(m, nivell); }).join("");
    jsonLdCataleg(llista);
});


window.addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });
window.addEventListener("storage", function () { location.reload(); });
