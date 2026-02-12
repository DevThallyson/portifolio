const text = "Hello! I am Thallyson";
const typingElement = document.getElementById("typing");

let index = 0;

function typeEffect() {
  if (index < text.length) {
    typingElement.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 120);
  }
}

window.addEventListener("load", typeEffect);
