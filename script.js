document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const backToTopBtn = document.getElementById("backToTop");

  /* --------------------------------------------------------------------------
     1. Sticky Navbar Scroll Effect
     -------------------------------------------------------------------------- */
  const handleNavbarScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };
  handleNavbarScroll();
  window.addEventListener("scroll", handleNavbarScroll, { passive: true });

  /* --------------------------------------------------------------------------
     2. Mobile Hamburger Menu Toggle & Close on Click
     -------------------------------------------------------------------------- */
  const closeMenu = () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  };

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((item) => {
    item.addEventListener("click", closeMenu);
  });

  /* --------------------------------------------------------------------------
     3. Active Navigation Link Highlighting on Scroll
     -------------------------------------------------------------------------- */
  const highlightActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };
  window.addEventListener("scroll", highlightActiveLink, { passive: true });

  /* --------------------------------------------------------------------------
     4. Scroll Reveal Animations (Intersection Observer)
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  /* --------------------------------------------------------------------------
     5. Animated Statistics Counters
     -------------------------------------------------------------------------- */
  const statNumbers = document.querySelectorAll(".stat-number");
  let statsAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach((counter) => {
      const target = Number(counter.getAttribute("data-target"));
      const duration = 1600;
      const startTime = performance.now();

      const updateCount = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target;
        }
      };
      requestAnimationFrame(updateCount);
    });
  };

  const statsSection = document.getElementById("stats");
  if (statsSection) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        if (entries[0].isIntersecting && !statsAnimated) {
          statsAnimated = true;
          animateCounters();
          observer.unobserve(statsSection);
        }
      },
      { threshold: 0.35 }
    );
    statsObserver.observe(statsSection);
  }

  /* --------------------------------------------------------------------------
     6. Back to Top Button
     -------------------------------------------------------------------------- */
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});