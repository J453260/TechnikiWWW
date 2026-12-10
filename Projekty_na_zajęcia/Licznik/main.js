const button = document.querySelector("#search-btn");
const result = document.querySelector("#result");

let count = 0;       // stan licznika, poza handlerem, żeby nie zerował się przy kliknięciu
let timerId = null;  // null = timer nieaktywny

function render() {
    result.textContent = `Licznik: ${count}`;
}

function tick() {
    count += 1;
    render();
}

function toggleCounter() {
    if (timerId !== null) {
        clearInterval(timerId);   // faktycznie zatrzymuje timer
        timerId = null;
        button.textContent = "Wznów licznik";
        return;
    }
    timerId = setInterval(tick, 1000);
    button.textContent = "Wstrzymaj licznik";
}

button.addEventListener("click", toggleCounter); // bez nawiasów!
button.textContent = "Start licznika";
render();