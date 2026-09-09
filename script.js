document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for the navigation and dock.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Automatically keep the footer year current.
  const year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Highlight the dock icon for the section currently in view.
  const sections = document.querySelectorAll("main section[id], header[id]");
  const dockLinks = document.querySelectorAll(".bottom-dock a");

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        dockLinks.forEach(link => link.classList.remove("active"));

        const active = document.querySelector(
          `.bottom-dock a[href="#${entry.target.id}"]`
        );

        if (active) active.classList.add("active");
      }
    });
  }, {
    threshold: 0.45
  });

  sections.forEach(section => sectionObserver.observe(section));
});
