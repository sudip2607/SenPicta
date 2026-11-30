import { createContext, useContext } from "react";

export const contacts = {
  us: { location: "New Jersey, USA", phone: "(732) 273-3347", phoneHref: "tel:+17322733347" },
  india: { location: "Kolkata, India", phone: "+91 99033 62321", phoneHref: "tel:+919903362321" }
};

export const ContactContext = createContext(contacts.us);

export function useContact() {
  return useContext(ContactContext);
}
