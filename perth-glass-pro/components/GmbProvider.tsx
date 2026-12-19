"use client";

import React, { createContext, useContext } from "react";
import { FALLBACK_GMB } from "@/app/actions/gmb";

// Matches what the layout passes in: the rating to one decimal place and the count with a "+".
const defaultGmb = { rating: FALLBACK_GMB.rating.toFixed(1), reviewCount: `${FALLBACK_GMB.reviewCount}+`, address: FALLBACK_GMB.address };
export const GmbContext = createContext(defaultGmb);

export const useGmb = () => useContext(GmbContext);

export default function GmbProvider({ children, value }: { children: React.ReactNode, value: any }) {
    return <GmbContext.Provider value={value}>{children}</GmbContext.Provider>;
}
