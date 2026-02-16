document.addEventListener("DOMContentLoaded", function () {
  var connectSection = document.querySelector(".connect-section");
  var connectContainer = document.querySelector(".connect-container");
  var websiteLink = document.querySelector(".brand-website");
  var socialButtons = document.querySelectorAll(".social-button");

  if (typeof IntersectionObserver !== "undefined" && connectSection) {
    var observer = new IntersectionObserver(
      function (entries, observerInstance) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            connectSection.classList.add("is-visible");
            observerInstance.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(connectSection);
  } else if (connectSection) {
    connectSection.classList.add("is-visible");
  }

  if (websiteLink && connectContainer) {
    websiteLink.addEventListener("click", function () {
      connectContainer.classList.add("opening");

      setTimeout(function () {
        connectContainer.classList.remove("opening");
      }, 400);
    });
  }

  if (socialButtons.length) {
    socialButtons.forEach(function (button) {
      button.addEventListener("mouseenter", function () {
        button.classList.add("is-hovered");
      });

      button.addEventListener("mouseleave", function () {
        button.classList.remove("is-hovered");
      });

      button.addEventListener("focus", function () {
        button.classList.add("is-hovered");
      });

      button.addEventListener("blur", function () {
        button.classList.remove("is-hovered");
      });

      button.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          button.click();
        }
      });
    });
  }
});

