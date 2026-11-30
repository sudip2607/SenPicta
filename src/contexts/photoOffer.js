import { createContext, useContext } from "react";

export const PhotoOfferContext = createContext(null);

export function usePhotoOffer() {
  return useContext(PhotoOfferContext);
}
