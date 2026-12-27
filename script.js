const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(contactForm);

  const name = formData.get("name");
  const email = formData.get("email");
  const project = formData.get("project");
  const message = formData.get("message");

  if (!name || !email || !project || !message) {
    formStatus.textContent = "Пожалуйста, заполните все поля.";
    return;
  }

  formStatus.textContent = "Форма заполнена! Готовим подключение отправки.";
});