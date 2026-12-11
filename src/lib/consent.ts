const CONSENT_KEY = "lightly-cookie-consent";
const GTM_ID = "GTM-58TRCV5P";

export type ConsentChoice = "accepted" | "rejected";

let gtmLoaded = false;

function loadGTM() {
  if (gtmLoaded) return;
  gtmLoaded = true;

  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);

  const iframe = document.createElement("iframe");
  iframe.src = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`;
  iframe.height = "0";
  iframe.width = "0";
  iframe.style.display = "none";
  iframe.style.visibility = "hidden";
  const noscript = document.createElement("noscript");
  noscript.appendChild(iframe);
  document.body.appendChild(noscript);
}

export function getConsent(): ConsentChoice | null {
  const v = localStorage.getItem(CONSENT_KEY);
  return v === "accepted" || v === "rejected" ? v : null;
}

export function setConsent(choice: ConsentChoice) {
  localStorage.setItem(CONSENT_KEY, choice);
  if (choice === "accepted") loadGTM();
}

// Only a reload actually stops/starts GTM cleanly, so re-opening the choice
// just clears it and reloads rather than trying to tear down a live tag.
export function resetConsent() {
  localStorage.removeItem(CONSENT_KEY);
  window.location.reload();
}

export function initConsent() {
  if (getConsent() === "accepted") loadGTM();
}
