// Menu mobilne: otwieranie i zamykanie listy linków
const przycisk = document.querySelector(".menu-przycisk");
const menu = document.querySelector("#menu-glowne");

function ustawMenu(otwarte) {
    menu.classList.toggle("otwarte", otwarte);
    przycisk.setAttribute("aria-expanded", String(otwarte));
    przycisk.setAttribute("aria-label", otwarte ? "Zamknij menu" : "Otwórz menu");
}

przycisk.addEventListener("click", () => {
    ustawMenu(!menu.classList.contains("otwarte"));
});

// Po kliknięciu w link menu się zamyka
menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") ustawMenu(false);
});
