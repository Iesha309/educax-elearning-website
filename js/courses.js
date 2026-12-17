
const modeToggle = document.createElement("button");
modeToggle.id = "modeToggle";
modeToggle.textContent = "🌙 Dark Mode";
modeToggle.style.marginLeft = "20px";
modeToggle.style.padding = "8px 16px";
modeToggle.style.border = "none";
modeToggle.style.borderRadius = "6px";
modeToggle.style.cursor = "pointer";
modeToggle.style.backgroundColor = "#007bff";
modeToggle.style.color = "#fff";
modeToggle.style.fontWeight = "bold";


document.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.querySelector(".nav-buttons");
  if (navButtons) navButtons.appendChild(modeToggle);
});


modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    modeToggle.textContent = "☀️ Light Mode";
  } else {
    modeToggle.textContent = "🌙 Dark Mode";
  }
});


const darkModeStyles = document.createElement("style");
darkModeStyles.textContent = `
  body.dark-mode {
    background-color: #121212;
    color: #f5f5f5;
    transition: background 0.4s ease, color 0.4s ease;
  }
  body.dark-mode .course-card {
    background-color: #1f2937;
    color: #f5f5f5;
  }
  body.dark-mode .membership-banner {
    background-color: #2a3b5f !important;
  }
  body.dark-mode .footer {
    background-color: #111;
  }
  body.dark-mode .navbar {
    background-color: #1e293b;
  }
`;
document.head.appendChild(darkModeStyles);


$(document).ready(function () {
  
  $(".course-card").hide().fadeIn(1200);

 
  $(".course-card").hover(
    function () {
      $(this).css({
        transform: "translateY(-8px)",
        boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
        transition: "all 0.3s ease"
      });
    },
    function () {
      $(this).css({
        transform: "translateY(0)",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
      });
    }
  );

  
  $("a[href^='#']").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate(
      {
        scrollTop: $($(this).attr("href")).offset().top
      },
      800
    );
  });
});
  const galleryImages = document.querySelectorAll(".gallery-grid img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".close");

  galleryImages.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "block";
      lightboxImg.src = img.src;
    });
  });

  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.style.display = "none";
  });