
  document.addEventListener("DOMContentLoaded", function() {

 
  const grid = document.querySelector('.courses-grid');

  if (grid) {
  
    grid.style.display = "flex";
    grid.style.overflowX = "auto";
    grid.style.scrollBehavior = "smooth";
    grid.style.gap = "20px";
    grid.style.scrollSnapType = "x mandatory";
    grid.style.paddingBottom = "10px";
    grid.style.justifyContent = "flex-start";
    grid.style.scrollbarWidth = "none"; 
    grid.style.msOverflowStyle = "none"; 


    grid.style.setProperty("scrollbar-width", "none");

    grid.querySelectorAll('.course-card').forEach(card => {
      card.style.scrollSnapAlign = "center";
      card.style.flexShrink = "0";
    });

   
    const prevBtn = document.createElement("button");
    const nextBtn = document.createElement("button");

    prevBtn.textContent = "❮";
    nextBtn.textContent = "❯";

    [prevBtn, nextBtn].forEach(btn => {
      btn.style.position = "absolute";
      btn.style.top = "50%";
      btn.style.transform = "translateY(-50%)";
      btn.style.background = "#0b1e39";
      btn.style.color = "#fff";
      btn.style.border = "none";
      btn.style.borderRadius = "50%";
      btn.style.padding = "10px 15px";
      btn.style.cursor = "pointer";
      btn.style.fontSize = "20px";
      btn.style.transition = "background 0.3s ease";
      btn.style.zIndex = "10";
    });

    prevBtn.style.left = "10px";
    nextBtn.style.right = "10px";

    prevBtn.onmouseenter = nextBtn.onmouseenter = e => e.target.style.background = "#1b3a6a";
    prevBtn.onmouseleave = nextBtn.onmouseleave = e => e.target.style.background = "#0b1e39";

  
    const section = document.querySelector('.courses-section');
    section.style.position = "relative";
    section.appendChild(prevBtn);
    section.appendChild(nextBtn);


    const scrollStep = 250;
    prevBtn.addEventListener("click", () => {
      grid.scrollBy({ left: -scrollStep, behavior: "smooth" });
    });
    nextBtn.addEventListener("click", () => {
      grid.scrollBy({ left: scrollStep, behavior: "smooth" });
    });

    setInterval(() => {
      if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth) {
        grid.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        grid.scrollBy({ left: scrollStep, behavior: "smooth" });
      }
    }, 4000);
  }


  window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
      navbar.classList.add("sticky");
    } else {
      navbar.classList.remove("sticky");
    }
  });

  const sections = document.querySelectorAll("section");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show-section");
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => observer.observe(section));

  const counters = document.querySelectorAll(".number");
  const speed = 200; 

  counters.forEach(counter => {
    const animate = () => {
      const value = +counter.getAttribute("data-target") || parseInt(counter.textContent);
      const current = +counter.innerText.replace(/\D/g, '');
      const increment = Math.ceil(value / speed);

      if (current < value) {
        counter.innerText = current + increment + "+";
        setTimeout(animate, 40);
      } else {
        counter.innerText = value + "+";
      }
    };
    animate();
  });

  const topBtn = document.createElement("button");
  topBtn.innerText = "↑";
  topBtn.id = "topBtn";
  document.body.appendChild(topBtn);

  topBtn.style.position = "fixed";
  topBtn.style.bottom = "30px";
  topBtn.style.right = "30px";
  topBtn.style.padding = "12px 18px";
  topBtn.style.borderRadius = "50%";
  topBtn.style.fontSize = "20px";
  topBtn.style.background = "#0b1e39";
  topBtn.style.color = "#fff";
  topBtn.style.border = "none";
  topBtn.style.cursor = "pointer";
  topBtn.style.display = "none";

  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 400 ? "block" : "none";
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", function() {
    document.querySelectorAll("section").forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        section.classList.add("show-section");
      }
    });
  });

});



