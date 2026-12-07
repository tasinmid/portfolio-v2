/* =========================================================
   Tahmid Hasan — portfolio interactions
   Vanilla JS. No dependencies.
   ========================================================= */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header + scroll progress ---------- */
  const head = $("[data-head]");
  const progress = $(".scroll-progress span");
  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      head?.classList.toggle("is-scrolled", y > 24);

      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(y / max, 1) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menu = $("[data-menu]");
  const menuBtn = $("[data-menu-btn]");
  let lastFocused = null;

  const getMenuFocusables = () =>
    $$("a[href], button:not([disabled])", menu).filter((el) => el.offsetParent !== null);

  const setMenu = (open) => {
    if (!menu || !menuBtn) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);

    if (open) {
      lastFocused = document.activeElement;
      menuBtn.focus();
    } else {
      const restore =
        lastFocused instanceof HTMLElement && lastFocused !== document.body
          ? lastFocused
          : menuBtn;
      restore.focus();
    }
  };

  menuBtn?.addEventListener("click", () => setMenu(!menu?.classList.contains("is-open")));

  const desktopQuery = window.matchMedia("(min-width: 1081px)");
  const onDesktopChange = (e) => {
    if (e.matches && menu?.classList.contains("is-open")) setMenu(false);
  };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", onDesktopChange);
  else desktopQuery.addListener(onDesktopChange);

  $$(".mobile-nav a, .mobile-menu-foot a", menu || document).forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu?.classList.contains("is-open")) {
      setMenu(false);
      return;
    }
    if (e.key !== "Tab" || !menu?.classList.contains("is-open")) return;

    const focusables = [menuBtn, ...getMenuFocusables()].filter(Boolean);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Active nav section ---------- */
  const navLinks = $$(".desk-nav .nav-link");
  const sections = navLinks
    .map((link) => $(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  const contactSection = $("#contact");
  if (contactSection && "IntersectionObserver" in window && navLinks.length) {
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove("is-active"));
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
    ).observe(contactSection);
  }

  /* ---------- Copy email ---------- */
  const toast = $("[data-toast]");
  let toastTimer = 0;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      area.remove();
      return ok;
    }
  };

  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      const ok = await copyText(text);
      showToast(ok ? "Email copied to clipboard" : "Copy failed — email is tasinmid@gmail.com");
    });
  });

  /* ---------- Smooth anchor offset for the fixed header ---------- */
  const headHeight = () => (head ? head.getBoundingClientRect().height : 76);

  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headHeight() + 1;
      window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
      if (link.classList.contains("skip-link")) target.focus({ preventScroll: true });
      if (history.pushState) history.pushState(null, "", id);
    });
  });

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
