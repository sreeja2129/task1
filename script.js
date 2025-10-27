document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", (e) => {
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields!");
      e.preventDefault();
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      alert("Enter a valid email address!");
      e.preventDefault();
    }
  });

  console.log("Portfolio loaded successfully!");
});
