(() => {
  const footer = document.querySelector(".portfolio-footer");
  if (!footer) return;
  const button = footer.querySelector("[data-copy-email]");
  const status = footer.querySelector("[role=status]");
  let reset;
  const spanish = () => document.documentElement.lang === "es";
  button.addEventListener("click", async () => {
    window.clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(button.dataset.copyEmail);
      status.textContent = spanish() ? "Copiado" : "Copied";
    } catch {
      status.textContent = spanish() ? "No se pudo copiar. Usa el enlace de correo." : "Could not copy. Use the email link.";
    }
    reset = window.setTimeout(() => { status.textContent = ""; }, 3000);
  });
  function translate() {
    footer.querySelector("[data-footer-close]").textContent = spanish()
      ? "Abierto a oportunidades en game design, sistemas, nivelación, UX o QA."
      : "Open to opportunities in game design, systems, level design, UX, or QA.";
    button.setAttribute("aria-label", spanish() ? "Copiar correo electrónico" : "Copy email address");
    footer.querySelectorAll("[data-social-label]").forEach(link => {
      link.setAttribute("aria-label", spanish() ? link.dataset.socialLabelEs : link.dataset.socialLabel);
    });
  }
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  translate();
})();
