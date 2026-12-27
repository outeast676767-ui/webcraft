
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const submitButton = contactForm.querySelector(".contact-submit");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);

  const data = {
    name: formData.get("name").trim(),
    email: formData.get("email").trim(),
    project: formData.get("project"),
    message: formData.get("message").trim()
  };

  submitButton.disabled = true;
  submitButton.textContent = "SENDING...";

  formStatus.textContent = "Отправляем заявку...";

  try {
    const response = await fetch(
      "https://webcraft-requests.outeast676767.workers.dev/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error("Не удалось отправить заявку");
    }

    formStatus.textContent =
      "Заявка успешно отправлена! Мы скоро свяжемся с вами.";

    contactForm.reset();

  } catch (error) {
    formStatus.textContent =
      "Ошибка отправки. Попробуйте немного позже.";

  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'SEND REQUEST <span>↗</span>';
  }
});
