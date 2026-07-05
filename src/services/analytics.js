const getEnvId = (key, pattern) => {
  const value = import.meta.env[key];
  if (typeof value !== "string") return "";

  const trimmed = value.trim();
  return pattern.test(trimmed) ? trimmed : "";
};

const appendScriptOnce = (id, src, configure) => {
  if (document.getElementById(id)) return;

  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  configure?.(script);
  document.head.appendChild(script);
};

function installGtm(gtmId) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js"
  });

  appendScriptOnce("sculptmd-gtm", `https://www.googletagmanager.com/gtm.js?id=${gtmId}`);

  if (!document.getElementById("sculptmd-gtm-noscript")) {
    const noscript = document.createElement("noscript");
    noscript.id = "sculptmd-gtm-noscript";
    noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
    document.body.prepend(noscript);
  }
}

function installGa4(measurementId) {
  appendScriptOnce("sculptmd-ga4", `https://www.googletagmanager.com/gtag/js?id=${measurementId}`);

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  window.gtag("js", new Date());
  window.gtag("config", measurementId);
}

export function installAnalytics() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const gtmId = getEnvId("VITE_GTM_ID", /^GTM-[A-Z0-9]+$/i);
  const ga4MeasurementId = getEnvId("VITE_GA4_MEASUREMENT_ID", /^G-[A-Z0-9]+$/i);

  if (gtmId) installGtm(gtmId);
  if (ga4MeasurementId) installGa4(ga4MeasurementId);
}
