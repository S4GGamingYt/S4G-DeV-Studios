// Loading Lucide
const loadScript = new Promise((resolve, reject) => {
  const script = document.createElement("script");

  script.src = "https://unpkg.com/lucide@latest";
  script.onload = resolve;
  script.onerror = reject;

  document.head.appendChild(script);

  script.src =
    "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";
  script.integrity =
    "sha384-+PW0IDVGGwmpaBQvcXY+W0BcpHpITFB3dSfSoGvDdHtLbrLpSbpGcvtQRM/BJpz+";
  script.onload = resolve;
  script.onerror = reject;

  document.head.appendChild(script);
});

loadScript
  .then(() => {
    lucide.createIcons();
    console.log("Lucide loaded successfully!");
    console.log("Bootstrap loaded successfully!");
  })
  .catch(() => {
    console.error("Error loading Lucide...");
    console.error("Error loading Bootstrap...");
  });