
// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}
// MENU CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.dataset.category;

        // Update active button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter food cards
        menuCards.forEach(function(card) {

            if (category === "all" ||
                card.dataset.category === category) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});


  // IMAGE GALLERY LIGHTBOX

  const galleryImages = document.querySelectorAll(".gallery-image");
  const imageModal = document.getElementById("imageModal");

  if (imageModal) {

      const modalImage = document.getElementById("modalImage");
      const modalCaption = document.getElementById("modalCaption");
      const closeModal = document.getElementById("closeModal");

      galleryImages.forEach(function(button) {

          button.addEventListener("click", function() {

              modalImage.src = button.dataset.image;
              modalImage.alt = button.dataset.caption;
              modalCaption.textContent = button.dataset.caption;

              imageModal.showModal();

          });

      });

      closeModal.addEventListener("click", function() {
          imageModal.close();
      });

      imageModal.addEventListener("click", function(event) {

          if (event.target === imageModal) {
              imageModal.close();
          }

      });

  }
  

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");
        const formMessage = document.getElementById("formMessage");

        // Check if all required fields are valid
        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            formMessage.textContent =
                "Please complete all fields correctly.";

            formMessage.style.color = "red";

            return;
        }

        // Display success message
        formMessage.textContent =
            "Thank you! Your message has been submitted successfully.";

        formMessage.style.color = "green";

        // Clear the form
        contactForm.reset();

    });

}

