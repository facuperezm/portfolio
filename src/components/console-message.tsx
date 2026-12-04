"use client";

import { useEffect } from "react";

export function ConsoleMessage() {
  useEffect(() => {
    console.log(
      `%c
  Facundo Perez Montalvo
  Frontend Developer

  React • Next.js • TypeScript
  AI product UIs • Auth • Payments

  Resume: https://www.facuperezm.com/resume
  Contact: facundoperezmontalvo@gmail.com
      `,
      "color: #10b981; font-size: 14px; font-family: monospace;",
    );
  }, []);

  return null;
}
