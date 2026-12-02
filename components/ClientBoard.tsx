"use client";

import dynamic from "next/dynamic";

// The board state lives in sessionStorage, which only exists in the browser.
// Skipping server prerendering means server and client never render different
// markup, so there is no hydration mismatch.
export const ClientBoard = dynamic(() => import("./Board").then((m) => m.Board), { ssr: false });
