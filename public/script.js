import { AOS } from "aos";

// Animate navbar on page load
window.addEventListener("load", () => {
  document.getElementById("navbar").classList.add("show");
});

// Initialize AOS animations
AOS.init({
  duration: 1000,  // Animation speed
  once: true       // Only animate once
});
