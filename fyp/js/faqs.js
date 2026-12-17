const faqs = document.querySelectorAll(".faq-question");
faqs.forEach(faq => {
  faq.addEventListener("click", () => {
    faq.parentElement.classList.toggle("active");
  });
});
