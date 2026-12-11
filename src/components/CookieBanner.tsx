import { useEffect, useState } from "react";
import { getConsent, initConsent, setConsent } from "../lib/consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(() => getConsent() === null);

  useEffect(() => {
    initConsent();
  }, []);

  if (!visible) return null;

  const choose = (choice: "accepted" | "rejected") => {
    setConsent(choice);
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4">
      <div className="flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-5 text-sm shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="leading-relaxed text-neutral-600">
          We use cookies to understand how people use this website. See our{" "}
          <a href="/privacy/" className="underline hover:text-neutral-900">
            Privacy Policy
          </a>{" "}
          for details.
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="rounded-full border border-neutral-300 px-4 py-2 font-medium text-neutral-600 hover:bg-neutral-50"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="rounded-full bg-neutral-900 px-4 py-2 font-medium text-white hover:bg-neutral-800"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
