const usuaris = [
    {nom: "admin", contrasenya: "admin"},
    {nom: "Quim", contrasenya: "2008"}
];

document.getElementById('login').addEventListener("submit", function (event) {
    event.preventDefault();
    const nom = document.getElementById("usuari").value;
    const contrasenya = document.getElementById("contrasenya").value;

    const trobat = usuaris.find(function (u) {
        return u.nom === nom && u.contrasenya === contrasenya;
    });

    if(trobat) {
        sessionStorage.setItem("usuari", trobat.nom);
        window.location.href = "inici.html";
    } else {
        document.getElementById("error").textContent = "Usuari o contrasenya incorrecte";
    }

});

document.getElementById('omet').addEventListener("click", function() {
    sessionStorage.setItem("usuari", "visitant");
    window.location.href = "inici.html"
});
