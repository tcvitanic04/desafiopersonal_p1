const intro = document.getElementById("intro");
const hello = document.querySelector(".hello");
const hola = document.querySelector(".hola");
const continueText = document.querySelector(".continue");
const screens = document.querySelectorAll(".screen");


setTimeout(() => {
  hello.classList.add("hidden");
  hola.classList.remove("hidden");
}, 2000);

setTimeout(() => {
  continueText.classList.remove("hidden");
}, 3500);

// Paso 2: click para avanzar al menú
intro.addEventListener("click", () => {
  fadeTo("menu");
});


document.querySelectorAll("[data-target]").forEach(btn => {
  btn.addEventListener("click", e => {
    const target = e.target.getAttribute("data-target");
    fadeTo(target);
  });
});


function fadeTo(targetId) {
  screens.forEach(screen => {
    if (screen.id === targetId) {
      screen.classList.add("active");
    } else {
      screen.classList.remove("active");
    }
  });
}