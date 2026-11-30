import React, { useEffect, useState } from "react";
import { ContactContext, contacts } from "./contact";

export function ContactProvider({ children }) {
  const [region, setRegion] = useState("us");

  useEffect(() => {
    const controller = new AbortController();
    async function loadRegion() {
      try {
        const response = await fetch("/api/visitor-region", {
          cache: "no-store",
          signal: controller.signal
        });
        if (!response.ok) throw new Error(`Region lookup failed: ${response.status}`);
        const data = await response.json();
        if (data.region !== "us" && data.region !== "india") {
          throw new Error("Region lookup returned an invalid response");
        }
        setRegion(data.region);
      } catch (error) {
        if (!controller.signal.aborted) console.error("Could not detect visitor region; using US contact details.", error);
      }
    }
    loadRegion();
    return () => controller.abort();
  }, []);

  return <ContactContext.Provider value={contacts[region]}>{children}</ContactContext.Provider>;
}
