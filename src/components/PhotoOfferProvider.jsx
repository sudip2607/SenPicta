import React, { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { PhotoOfferContext } from "../contexts/photoOffer";

export default function PhotoOfferProvider({ children }) {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [error, setError] = useState("");
  const mountDialog = useCallback((element) => {
    if (element && !element.open) element.showModal();
  }, []);

  const openOffer = (selectedPhoto) => {
    setAmount("");
    setCurrency("USD");
    setError("");
    setPhoto(selectedPhoto);
  };

  const submitOffer = (event) => {
    event.preventDefault();
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0 || !Number.isSafeInteger(Math.round(value * 100))) {
      setError("Enter a valid offer greater than zero.");
      return;
    }
    const photoOffer = { src: photo.src, alt: photo.alt, amount: value.toFixed(2), currency };
    event.currentTarget.closest("dialog").close();
    navigate("/contact", { state: { photoOffer } });
  };

  return (
    <PhotoOfferContext.Provider value={openOffer}>
      {children}
      {photo && createPortal(
        <dialog
          ref={mountDialog}
          onClose={() => setPhoto(null)}
          onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.currentTarget.close();
            }
          }}
          aria-labelledby="photo-offer-title"
          className="w-[calc(100%-2rem)] max-w-md max-h-[90vh] overflow-y-auto rounded-2xl p-0 backdrop:bg-black/70"
          style={{ backgroundColor: theme.background, color: theme.text }}
        >
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p style={{ color: theme.primary }} className="text-xs font-semibold uppercase tracking-widest mb-2">Photo request</p>
                <h2 id="photo-offer-title" style={{ color: theme.text }} className="text-2xl font-light">Paid Download</h2>
              </div>
              <button type="button" aria-label="Close offer dialog" onClick={(event) => event.currentTarget.closest("dialog").close()}
                style={{ color: theme.textMuted }} className="bg-transparent text-2xl leading-none p-1">×</button>
            </div>
            <div className="flex items-center gap-4 mb-5">
              <img src={photo.thumb} alt="" draggable="false" onContextMenu={(event) => event.preventDefault()}
                className="w-20 h-20 rounded-lg object-cover" />
              <p style={{ color: theme.textMuted }} className="text-sm break-words min-w-0">{photo.alt}</p>
            </div>
            <p style={{ color: theme.textMuted }} className="text-sm leading-relaxed mb-5">
              Send me your offer for a digital file to arrange printing. I’ll review it and contact you to discuss the details. No payment is taken now.
            </p>
            <form onSubmit={submitOffer}>
              <div className="grid grid-cols-[1fr_auto] gap-3 mb-4">
                <div>
                  <label htmlFor="offer-amount" className="block text-sm font-medium mb-2">Your offer</label>
                  <input id="offer-amount" type="number" min="0.01" step="0.01" required value={amount}
                    onChange={(event) => { setAmount(event.target.value); setError(""); }}
                    style={{ backgroundColor: theme.light, borderColor: theme.border, color: theme.text }}
                    className="w-full border rounded-lg px-3 py-3" placeholder="0.00" autoFocus />
                </div>
                <div>
                  <label htmlFor="offer-currency" className="block text-sm font-medium mb-2">Currency</label>
                  <select id="offer-currency" value={currency} onChange={(event) => setCurrency(event.target.value)}
                    style={{ backgroundColor: theme.light, borderColor: theme.border, color: theme.text }}
                    className="border rounded-lg px-3 py-3">
                    <option value="USD">USD</option>
                    <option value="INR">INR</option>
                  </select>
                </div>
              </div>
              {error && <p role="alert" style={{ color: theme.primary }} className="text-sm mb-4">{error}</p>}
              <button type="submit" style={{ backgroundImage: theme.gradientH }}
                className="w-full rounded-lg py-3 text-white font-medium">Continue to request</button>
            </form>
          </div>
        </dialog>,
        document.body
      )}
    </PhotoOfferContext.Provider>
  );
}
