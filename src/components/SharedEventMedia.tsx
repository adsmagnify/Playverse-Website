"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  eventImageTransitionName,
  eventTitleTransitionName,
} from "@/lib/sharedTransition";
import { bgImageStyle } from "@/lib/bgImage";

export function SharedEventImage({
  slug,
  src,
  overlayClassName = "",
  imageClassName = "",
}: {
  slug: string;
  src: string;
  overlayClassName?: string;
  imageClassName?: string;
}) {
  const style: CSSProperties = {
    viewTransitionName: eventImageTransitionName(slug),
    ...bgImageStyle(src),
  };

  return (
    <>
      <div
        className={`pv-bg absolute inset-0 z-0 bg-cover bg-center bg-no-repeat ${imageClassName}`}
        style={style}
        aria-hidden
      />
      {overlayClassName ? (
        <div
          className={`pointer-events-none absolute inset-0 z-[1] ${overlayClassName}`}
          aria-hidden
        />
      ) : null}
    </>
  );
}

export function SharedEventTitle({
  slug,
  children,
  className = "",
  as: Tag = "h3",
}: {
  slug: string;
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const style: CSSProperties = {
    viewTransitionName: eventTitleTransitionName(slug),
  };

  return (
    <Tag className={className} style={style}>
      {children}
    </Tag>
  );
}
