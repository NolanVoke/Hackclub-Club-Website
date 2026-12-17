 const canvas = document.querySelector(".digital-rain");
 const context = canvas.getContext("2d");
 const hero = canvas.closest(".hero");
 const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
 const glyphs = "A10B10O10U10T0110U10S10101101010101010101010";
 const fontSize = 24;
 let drops = [];
 let width = 0;
 let height = 0;
 let frame = 0;
 let lastDraw = 0;

 function resizeRain() {
     cancelAnimationFrame(frame);
     const bounds = hero.getBoundingClientRect();
     const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
     width = bounds.width;
     height = bounds.height;
     canvas.width = Math.floor(width * pixelRatio);
     canvas.height = Math.floor(height * pixelRatio);
     context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
     context.font = `${fontSize}px monospace`;
     drops = Array.from({ length: Math.ceil(width / fontSize) }, () => Math.random() * -height / fontSize);
     lastDraw = 0;
     drawRain();
 }

 function drawRain(timestamp = 0) {
     if (!reducedMotion.matches && timestamp - lastDraw < 96) {
         frame = requestAnimationFrame(drawRain);
         return;
     }
     lastDraw = timestamp;
     context.fillStyle = "rgba(9, 11, 10, 0.12)";
     context.fillRect(0, 0, width, height);
     context.font = `${fontSize}px monospace`;

     for (let column = 0; column < drops.length; column++) {
         const y = drops[column] * fontSize;
         const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
         context.fillStyle = Math.random() > .925 ? "#00EDD9" : "#008AED";
         context.fillText(glyph, column * fontSize, y);
         if (y > height && Math.random() > 0.975) drops[column] = 0;
         drops[column] += reducedMotion.matches ? 0 : 0.92;
     }

     if (!reducedMotion.matches) frame = requestAnimationFrame(drawRain);
 }

 if (context) {
     resizeRain();
     window.addEventListener("resize", resizeRain);
     reducedMotion.addEventListener("change", () => {
         cancelAnimationFrame(frame);
         lastDraw = 0;
         drawRain();
     });
 } else {
     console.error("Digital rain effect could not start: canvas rendering is unavailable.");
 }