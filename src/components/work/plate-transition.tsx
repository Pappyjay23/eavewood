"use client";

import { ViewTransition, type ReactNode } from "react";

/**
 * Shared plate identity across routes: the same 4:5 plate morphs between the
 * /work preview, the project cover and the next-project handoff.
 */
export function PlateTransition({
  name,
  share = "morph",
  children,
}: {
  name: string;
  share?: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition name={name} share={share} default="none">
      {children}
    </ViewTransition>
  );
}
