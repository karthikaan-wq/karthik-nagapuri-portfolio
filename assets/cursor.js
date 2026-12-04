(() => {
  const root = document.documentElement;
  const dot = document.querySelector(".custom-cursor");
  const ring = document.querySelector(".custom-cursor-ring");
  const supportsCustomCursor = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (!dot || !ring || !supportsCustomCursor) return;

  let active = false;
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  function updateCursor(event) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!active) {
      root.classList.add("cursor-active");
      active = true;
    }

    if (!frame) {
      frame = window.requestAnimationFrame(() => {
        dot.style.left = `${pointerX}px`;
        dot.style.top = `${pointerY}px`;
        ring.style.left = `${pointerX}px`;
        ring.style.top = `${pointerY}px`;
        frame = 0;
      });
    }

    const target =
      event.target instanceof Element
        ? event.target.closest(
            'a, button, input, textarea, select, [role="button"], [data-cursor-hover]'
          )
        : null;
    ring.classList.toggle("is-hovering", Boolean(target));
    dot.classList.toggle("is-hovering", Boolean(target));
  }

  function clearCursor() {
    root.classList.remove("cursor-active");
    ring.classList.remove("is-hovering", "is-pressed");
    dot.classList.remove("is-hovering", "is-pressed");
    active = false;
  }

  document.addEventListener("pointermove", updateCursor, { passive: true });
  document.addEventListener(
    "pointerdown",
    (event) => {
      updateCursor(event);
      if (event.pointerType === "touch") return;
      ring.classList.add("is-pressed");
      dot.classList.add("is-pressed");
    },
    { passive: true }
  );
  document.addEventListener(
    "pointerup",
    () => {
      ring.classList.remove("is-pressed");
      dot.classList.remove("is-pressed");
    },
    { passive: true }
  );
  document.addEventListener("pointercancel", clearCursor, { passive: true });
  document.addEventListener(
    "pointerout",
    (event) => {
      if (!event.relatedTarget) clearCursor();
    },
    { passive: true }
  );
  window.addEventListener("blur", clearCursor);
})();
