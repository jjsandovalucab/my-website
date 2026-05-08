// main.js — a place to add interactivity as you learn

// Example: log a message when the page loads
console.log("Page loaded:", document.title);

// Example: highlight the current nav link (already handled via CSS class,
// but here's how you'd do it dynamically with JS)
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(link => {
  link.classList.remove("active");
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});
