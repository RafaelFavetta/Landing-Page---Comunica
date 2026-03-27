function isEmailValid(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function setupContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("#contactForm");
  const feedback = document.querySelector<HTMLParagraphElement>("#formFeedback");
  const submitButton = document.querySelector<HTMLButtonElement>("#submitBtn");

  if (!form || !feedback || !submitButton) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      feedback.dataset.state = "error";
      feedback.textContent = "Preencha todos os campos para enviar sua mensagem.";
      return;
    }

    if (!isEmailValid(email)) {
      feedback.dataset.state = "error";
      feedback.textContent = "Informe um e-mail válido para continuarmos.";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Enviando...";

    window.setTimeout(() => {
      feedback.dataset.state = "success";
      feedback.textContent = "Mensagem enviada com sucesso. A equipe Verdanza vai falar com você.";
      form.reset();
      submitButton.disabled = false;
      submitButton.textContent = "Enviar mensagem";
    }, 900);
  });
}
