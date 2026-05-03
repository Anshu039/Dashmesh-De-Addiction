  const faqs = document.querySelectorAll(".faq-item");

  faqs.forEach(item => {
    item.querySelector(".faq-question").addEventListener("click", () => {

      // Close others (optional)
      faqs.forEach(el => {
        if (el !== item) el.classList.remove("active");
      });

      item.classList.toggle("active");
    });
  });
