(function () {
  var currentSlideIndex = 0;
  var isNavigating = false;

  function setupPageEntryTransition() {
    var direction = sessionStorage.getItem("slideTransitionDirection");
    if (!direction) {
      return;
    }

    var enterClass = direction === "back" ? "from-back" : "from-forward";
    document.body.classList.add("page-enter", enterClass);

    requestAnimationFrame(function () {
      document.body.classList.add("enter-active");
    });

    setTimeout(function () {
      document.body.classList.remove("page-enter", "from-back", "from-forward", "enter-active");
      sessionStorage.removeItem("slideTransitionDirection");
    }, 280);
  }

  function createZoomOverlay() {
    var overlay = document.createElement("div");
    overlay.className = "image-zoom-overlay";
    overlay.innerHTML =
      '<div class="image-zoom-container"><img class="image-zoom-img" alt="zoom" /></div>';
    overlay.addEventListener("click", function () {
      overlay.classList.remove("open");
    });
    document.body.appendChild(overlay);
    return overlay;
  }

  function setupImageZoom() {
    var overlay = createZoomOverlay();
    var zoomImg = overlay.querySelector(".image-zoom-img");

    document.querySelectorAll(".image-card img").forEach(function (img) {
      img.classList.add("zoomable");
      img.addEventListener("click", function (event) {
        event.stopPropagation();
        zoomImg.src = img.src;
        zoomImg.alt = img.alt || "zoom";
        overlay.classList.add("open");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && overlay.classList.contains("open")) {
        overlay.classList.remove("open");
      }
    });

    return overlay;
  }

  function getCurrentSlideContent() {
    var slides = document.querySelectorAll(".slide");
    return slides[currentSlideIndex];
  }

  function canScrollDown(slide) {
    if (!slide) return false;
    return slide.scrollTop + slide.clientHeight < slide.scrollHeight - 5;
  }

  function canScrollUp(slide) {
    if (!slide) return false;
    return slide.scrollTop > 0;
  }

  function scrollOnePage(slide, direction) {
    slide.scrollBy({
      top: direction > 0 ? slide.clientHeight : -slide.clientHeight,
      behavior: "smooth",
    });
  }

  function goToSlide(index) {
    var slides = document.querySelectorAll(".slide");

    if (isNavigating || index < 0 || index >= slides.length) {
      return;
    }

    if (index === currentSlideIndex) {
      return;
    }

    isNavigating = true;
    var direction = index > currentSlideIndex ? "forward" : "back";
    currentSlideIndex = index;

    var targetSlide = slides[index];
    var container = document.querySelector(".slide-container");
    var offset = targetSlide.offsetLeft;

    // Aplicar transición visual
    var enterClass = direction === "back" ? "from-back" : "from-forward";
    document.body.classList.add("page-enter", enterClass);

    requestAnimationFrame(function () {
      document.body.classList.add("enter-active");

      // Scroll suave horizontal
      container.scrollTo({
        left: offset,
        behavior: "smooth"
      });

      // Reset scroll vertical de la nueva slide
      targetSlide.scrollTop = 0;
    });

    setTimeout(function () {
      document.body.classList.remove("page-enter", "from-back", "from-forward", "enter-active");
      isNavigating = false;
    }, 320);

    updateDots();
  }

  function updateDots() {
    var dots = document.querySelectorAll(".nav-dot");
    dots.forEach(function (dot, index) {
      if (index === currentSlideIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  function buildDots() {
    var nav = document.getElementById("navigation");
    var slides = document.querySelectorAll(".slide");

    if (!nav) {
      return;
    }

    slides.forEach(function (slide, index) {
      var dot = document.createElement("button");
      dot.className = "nav-dot" + (index === 0 ? " active" : "");
      dot.title = "Diapositiva " + (index + 1);
      dot.setAttribute("aria-label", "Diapositiva " + (index + 1));
      dot.addEventListener("click", function () {
        goToSlide(index);
      });
      nav.appendChild(dot);
    });
  }

  function setupNavigation() {
    setupPageEntryTransition();

    var slides = document.querySelectorAll(".slide");
    var zoomOverlay = setupImageZoom();

    if (slides.length === 0) return;

    currentSlideIndex = 0;
    buildDots();

    // Hacer slides scrollables verticalmente SOLO si el contenido lo requiere
    slides.forEach(function (slide) {
      slide.style.overflowY = "auto";
      slide.style.overflowX = "hidden";

      // Verificar si el contenido excede la altura disponible
      requestAnimationFrame(function () {
        if (slide.scrollHeight <= slide.clientHeight) {
          slide.style.overflowY = "hidden";
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (zoomOverlay.classList.contains("open")) {
        return;
      }

      var currentSlide = getCurrentSlideContent();

      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (canScrollDown(currentSlide)) {
          scrollOnePage(currentSlide, 1);
        } else {
          goToSlide(currentSlideIndex + 1);
        }
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (canScrollUp(currentSlide)) {
          scrollOnePage(currentSlide, -1);
        } else {
          goToSlide(currentSlideIndex - 1);
        }
      }
    });

    document.addEventListener(
      "wheel",
      function (e) {
        if (zoomOverlay.classList.contains("open")) {
          return;
        }

        e.preventDefault();

        var currentSlide = getCurrentSlideContent();

        if (e.deltaY > 0) {
          if (canScrollDown(currentSlide)) {
            scrollOnePage(currentSlide, 1);
          } else {
            goToSlide(currentSlideIndex + 1);
          }
        }

        if (e.deltaY < 0) {
          if (canScrollUp(currentSlide)) {
            scrollOnePage(currentSlide, -1);
          } else {
            goToSlide(currentSlideIndex - 1);
          }
        }
      },
      { passive: false }
    );
  }

  setupNavigation();
})();
