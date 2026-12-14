const whatsappNumber = "249912898801";

document.querySelectorAll("[data-message]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const message = encodeURIComponent(link.dataset.message);
    const url = whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${message}`
      : `https://wa.me/?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});
