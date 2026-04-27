/**
 * NEXUS Dashboard — Loader Component
 * Neon-glow circular animated spinner.
 */

"use client";

export default function Loader({ size = 36 }) {
  return (
    <div className="flex items-center justify-center py-8">
      <div
        className="neon-spinner"
        style={{ width: size, height: size }}
        aria-label="Loading"
      />
    </div>
  );
}
