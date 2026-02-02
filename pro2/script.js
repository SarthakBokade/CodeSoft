// 1. Mobile Navigation
const navSlide = () => {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav-links");
  const burgerDivs = document.querySelectorAll(".burger div");

  if (burger) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("nav-active");

      // Toggle burger animation logic if needed
      burgerDivs.forEach((div) => div.classList.toggle("toggle"));
    });
  }
};

// 2. Scroll Animation (Reveal on Scroll)
const scrollObserver = () => {
  const hiddenElements = document.querySelectorAll(".hidden");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });

  hiddenElements.forEach((el) => observer.observe(el));
};

// 3. Number Counter Animation
const counterAnim = () => {
  const counters = document.querySelectorAll(".stat h3");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute("data-target");
        const speed = 200;

        const updateCount = () => {
          const count = +counter.innerText;
          const inc = target / speed;

          if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 15);
          } else {
            counter.innerText = target;
          }
        };
        updateCount();
        observer.unobserve(counter);
      }
    });
  });

  counters.forEach((counter) => observer.observe(counter));
};

// Init functions
navSlide();
scrollObserver();
counterAnim();
