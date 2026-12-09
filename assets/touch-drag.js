/* ==========================================================================
   Güvenli Alan — Mobile & Touch Pointer-Events Drag & Drop Engine
   Works seamlessly on iOS Safari, Android Chrome, Tablets & Touchscreens
   ========================================================================== */
(function () {
  window.enableTouchDrag = function ({
    itemSelector,
    dropSelector,
    getItemId,
    getDropKey,
    onDrop,
    activeClass = "drag-over"
  }) {
    let dragging = null; // { el, ghost, id, startX, startY, offsetX, offsetY, started, activeZone }

    function cleanup() {
      if (!dragging) return;
      if (dragging.ghost && dragging.ghost.parentNode) {
        dragging.ghost.parentNode.removeChild(dragging.ghost);
      }
      if (dragging.el) {
        dragging.el.style.opacity = "";
      }
      if (dragging.activeZone) {
        dragging.activeZone.classList.remove(activeClass);
      }
      document.body.style.userSelect = "";
      dragging = null;
    }

    function findDropZone(x, y) {
      const els = document.elementsFromPoint(x, y);
      for (const el of els) {
        const zone = el.closest ? el.closest(dropSelector) : null;
        if (zone) return zone;
      }
      return null;
    }

    document.addEventListener("pointerdown", (e) => {
      // Only activate for touch or pen (mouse uses native HTML5 drag & drop)
      if (e.pointerType === "mouse") return;
      if (e.target.closest("button, a, input, textarea, [contenteditable]")) return;

      const item = e.target.closest(itemSelector);
      if (!item) return;

      const id = getItemId(item);
      if (!id) return;

      const rect = item.getBoundingClientRect();
      dragging = {
        el: item,
        id,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        width: rect.width,
        started: false,
        ghost: null,
        activeZone: null
      };
    }, { passive: true });

    document.addEventListener("pointermove", (e) => {
      if (!dragging || e.pointerId !== dragging.pointerId) return;

      const dx = e.clientX - dragging.startX;
      const dy = e.clientY - dragging.startY;

      if (!dragging.started) {
        if (Math.hypot(dx, dy) < 8) return;
        dragging.started = true;
        document.body.style.userSelect = "none";

        const ghost = dragging.el.cloneNode(true);
        ghost.style.position = "fixed";
        ghost.style.zIndex = "9999";
        ghost.style.pointerEvents = "none";
        ghost.style.width = `${Math.min(dragging.width, window.innerWidth - 32)}px`;
        ghost.style.margin = "0";
        ghost.style.boxShadow = "0 18px 40px rgba(15, 23, 42, 0.25)";
        ghost.style.transform = "rotate(-1.5deg) scale(1.03)";
        ghost.style.transition = "none";
        document.body.appendChild(ghost);
        dragging.ghost = ghost;
        dragging.el.style.opacity = "0.35";
      }

      e.preventDefault();
      dragging.ghost.style.left = `${e.clientX - dragging.offsetX}px`;
      dragging.ghost.style.top = `${e.clientY - dragging.offsetY}px`;

      const zone = findDropZone(e.clientX, e.clientY);
      if (dragging.activeZone !== zone) {
        if (dragging.activeZone) dragging.activeZone.classList.remove(activeClass);
        dragging.activeZone = zone;
        if (zone) zone.classList.add(activeClass);
      }
    }, { passive: false });

    document.addEventListener("pointerup", (e) => {
      if (!dragging || e.pointerId !== dragging.pointerId) return;
      if (dragging.started && dragging.activeZone) {
        const key = getDropKey(dragging.activeZone);
        const itemId = dragging.id;
        cleanup();
        if (key) onDrop(itemId, key);
      } else {
        cleanup();
      }
    });

    document.addEventListener("pointercancel", cleanup);
  };
})();
