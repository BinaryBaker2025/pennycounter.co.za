const body = document.body;
const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const submenuToggles = document.querySelectorAll(".nav-submenu-toggle");
const desktopMedia = window.matchMedia("(min-width: 960px)");

function closeMenu() {
  if (!siteHeader || !navToggle) {
    return;
  }

  siteHeader.dataset.menuOpen = "false";
  navToggle.setAttribute("aria-expanded", "false");
  body.classList.remove("menu-open");
}

function openMenu() {
  if (!siteHeader || !navToggle) {
    return;
  }

  siteHeader.dataset.menuOpen = "true";
  navToggle.setAttribute("aria-expanded", "true");
  body.classList.add("menu-open");
}

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteHeader.dataset.menuOpen === "true";
    if (isOpen) {
      closeMenu();
      return;
    }
    openMenu();
  });
}

submenuToggles.forEach((button) => {
  const item = button.closest(".nav-item");
  const menu = document.getElementById(button.getAttribute("aria-controls"));

  if (!item || !menu) {
    return;
  }

  button.addEventListener("click", () => {
    if (desktopMedia.matches) {
      const isOpen = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
      return;
    }

    const isOpen = item.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

document.addEventListener("click", (event) => {
  if (!siteHeader) {
    return;
  }

  if (!siteHeader.contains(event.target)) {
    closeMenu();
    submenuToggles.forEach((button) => {
      const item = button.closest(".nav-item");
      if (!item) {
        return;
      }
      item.classList.remove("is-open");
      button.setAttribute("aria-expanded", "false");
    });
  }
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

function syncAccordionState() {
  const detailsElements = document.querySelectorAll("details[data-desktop-static='true']");

  detailsElements.forEach((details) => {
    const defaultOpenOnMobile = details.hasAttribute("data-mobile-default-open");

    if (desktopMedia.matches) {
      details.open = true;
      return;
    }

    details.open = defaultOpenOnMobile;
  });
}

syncAccordionState();

if (desktopMedia.addEventListener) {
  desktopMedia.addEventListener("change", () => {
    closeMenu();
    syncAccordionState();
  });
} else if (desktopMedia.addListener) {
  desktopMedia.addListener(() => {
    closeMenu();
    syncAccordionState();
  });
}

document.querySelectorAll("details[data-desktop-static='true'] > summary").forEach((summary) => {
  summary.addEventListener("click", (event) => {
    if (desktopMedia.matches) {
      event.preventDefault();
    }
  });
});

const revealTargets = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}
