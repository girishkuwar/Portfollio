const navLinks = document.querySelectorAll("#navlist .list a");

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    document.querySelector("#navlist .selected")?.classList.remove("selected");
    this.parentElement.classList.add("selected");
    navlistR?.classList.remove("open");
    menu?.classList.remove("bx-x");
  });
});

const menu = document.querySelector("#menu");
const navlistR = document.querySelector(".navlist ul");

const themeToggle = document.querySelector("#theme-toggle");
let savedTheme = null;

try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
  // The toggle still works for this page view when storage is unavailable.
}

if (savedTheme === "light") {
  document.body.dataset.theme = "light";
}

function updateThemeToggle(theme) {
  const isLight = theme === "light";
  const label = isLight ? "Switch to dark mode" : "Switch to light mode";
  const logo = document.querySelector("#logo");
  themeToggle?.setAttribute("aria-label", label);
  themeToggle?.setAttribute("title", label);
  if (logo) logo.src = isLight ? "img/GSLOGO2.png" : "img/GSLOGO.png";

  const icon = themeToggle?.querySelector("i");
  const text = themeToggle?.querySelector("span");
  if (icon) icon.className = `bx ${isLight ? "bx-moon" : "bx-sun"}`;
  if (text) text.textContent = isLight ? "Dark mode" : "Light mode";
}

if (themeToggle) {
  updateThemeToggle(document.body.dataset.theme || "dark");
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";
    if (nextTheme === "light") {
      document.body.dataset.theme = "light";
    } else {
      delete document.body.dataset.theme;
    }
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      // Keep the selected theme for this page view when storage is unavailable.
    }
    updateThemeToggle(nextTheme);
  });
}

if (menu && navlistR) {
  menu.addEventListener("click", () => {
    menu.classList.toggle("bx-x");
    navlistR.classList.toggle("open");
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      entry.target.classList.remove("hidden-on-load");
      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".scroll-animate").forEach((el) => {
  observer.observe(el);
});

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form && status) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        status.innerHTML = "Message sent!";
        form.reset();
      } else {
        status.innerHTML = "Failed to send message.";
      }
    } catch (err) {
      status.innerHTML = "Something went wrong.";
    }
  });
}

const texts = ["Web Developer", "React Developer", "Frontend Enthusiast"];
const glitchChars = "!@#$%^&*()_+=<>?/\\|~";
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const speedRange = [50, 130];
const display = document.querySelector(".typewriter-text");

function randomSpeed(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function glitchLetter(letter) {
  if (Math.random() < 0.2) {
    const randomChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
    return randomChar;
  }
  return letter;
}

function typeEffect() {
  if (!display) return;

  const currentText = texts[textIndex];

  if (!isDeleting) {
    const letter = currentText.charAt(charIndex);
    display.textContent += glitchLetter(letter);
    charIndex++;

    if (charIndex < currentText.length) {
      setTimeout(typeEffect, randomSpeed(...speedRange));
    } else {
      setTimeout(() => {
        isDeleting = true;
        typeEffect();
      }, 1500);
    }
  } else {
    display.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex > 0) {
      setTimeout(typeEffect, 40);
    } else {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      display.textContent = "";
      setTimeout(typeEffect, 500);
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (display) {
    display.textContent = "";
    typeEffect();
  }
});

// document.addEventListener("mousemove", (e) => {
//   const background = document.querySelector(".background-img");
//   if (!background) return;

//   const x = (e.clientX / window.innerWidth - 0.5) * 20;
//   const y = (e.clientY / window.innerHeight - 0.5) * 20;
//   background.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
// });
