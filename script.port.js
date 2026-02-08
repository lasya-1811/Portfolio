document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Your message has been sent!");
});

/* Typing effect */
const words = ["Web Developer", "Frontend Developer"];
let i = 0; // Current word index
let j = 0; // Current character index
let isDeleting = false;
let speed = 40; // Typing speed (increase to slow down)

function typeEffect() {
    let typingElement = document.querySelector(".typing");
    let currentWord = words[i];

    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, j--);
        speed = 40; // Faster deleting speed
    } else {
        typingElement.textContent = currentWord.substring(0, j++);
        speed = 50; // Slower typing speed
    }

    if (j === currentWord.length + 1) {
        isDeleting = true;
        speed = 50; // Pause before deleting
    } else if (j === 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
        speed = 50; // Pause before typing next word
    }

    setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);
 