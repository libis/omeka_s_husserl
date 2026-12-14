document.addEventListener("DOMContentLoaded", function () {
    const imageWrappers = document.querySelectorAll(".info-wrapper-image");

    imageWrappers.forEach((wrapper) => {
      const viewport = wrapper.querySelector(".info-wrapper-image__viewport");
      const image = viewport?.querySelector("img");

      const zoomOpenBtn = wrapper.querySelector(".zoom-open-btn");
      const zoomCloseBtn = wrapper.querySelector(".zoom-close-btn");
      const zoomInBtn = wrapper.querySelector(".zoom-in-btn");
      const zoomOutBtn = wrapper.querySelector(".zoom-out-btn");

      if (!viewport || !image || !zoomOpenBtn || !zoomCloseBtn || !zoomInBtn || !zoomOutBtn) {
        return;
      }

      let scale = 1;
      let translateX = 0;
      let translateY = 0;

      let isDragging = false;
      let startX = 0;
      let startY = 0;

      const minScale = 0.2;
      const maxScale = 6;
      const zoomStep = 0.2;

      let isZoomActive = false;

      function updateTransform() {
        const viewportWidth = viewport.clientWidth;
        const viewportHeight = viewport.clientHeight;

        const imageWidth = image.clientWidth * scale;
        const imageHeight = image.clientHeight * scale;

        const maxX = Math.max(0, (imageWidth - viewportWidth) / 2);
        const maxY = Math.max(0, (imageHeight - viewportHeight) / 2);

        translateX = Math.max(-maxX, Math.min(maxX, translateX));
        translateY = Math.max(-maxY, Math.min(maxY, translateY));

        image.style.transform =
          `translate(${translateX}px, ${translateY}px) scale(${scale})`;
      }

      zoomOpenBtn.addEventListener("click", function () {
        isZoomActive = true;

        wrapper.classList.add("is-zoom-active");

        scale = 1;
        translateX = 0;
        translateY = 0;

        updateTransform();
      });

      zoomCloseBtn.addEventListener("click", function () {
        isZoomActive = false;
        isDragging = false;

        wrapper.classList.remove("is-zoom-active", "is-dragging");

        scale = 1;
        translateX = 0;
        translateY = 0;

        updateTransform();
      });

      zoomInBtn.addEventListener("click", function () {
        if (!isZoomActive) return;

        scale = Math.min(maxScale, scale + zoomStep);

        updateTransform();
      });

      zoomOutBtn.addEventListener("click", function () {
        if (!isZoomActive) return;

        scale = Math.max(minScale, scale - zoomStep);

        updateTransform();
      });

      viewport.addEventListener("pointerdown", function (e) {
        if (!isZoomActive ) return;

        if (e.pointerType === "mouse" && e.button !== 0) return;

        isDragging = true;

        startX = e.clientX - translateX;
        startY = e.clientY - translateY;

        wrapper.classList.add("is-dragging");

        viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener("pointermove", function (e) {
        if (!isDragging) return;

        translateX = e.clientX - startX;
        translateY = e.clientY - startY;

        updateTransform();
      });

      function stopDragging() {
        isDragging = false;

        wrapper.classList.remove("is-dragging");
      }

      viewport.addEventListener("pointerup", stopDragging);
      viewport.addEventListener("pointercancel", stopDragging);
      viewport.addEventListener("lostpointercapture", stopDragging);

      viewport.addEventListener("wheel", function (e) {
        if (!isZoomActive) return;

        e.preventDefault();

        const delta = e.deltaY > 0 ? -0.2 : 0.2;

        scale = Math.max(
            minScale,
            Math.min(maxScale, scale + delta)
        );

        updateTransform();
      }, { passive: false });

      window.addEventListener("resize", updateTransform);

    });
});
