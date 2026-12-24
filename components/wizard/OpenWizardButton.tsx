"use client";

/** Any button that should open the site-wide request wizard. */
export function OpenWizardButton({ className, children, cta }: { className?: string; children: React.ReactNode; cta?: string }) {
  return (
    <button type="button" data-renta-cta={cta} onClick={() => window.dispatchEvent(new Event("jinia:open-wizard"))} className={className}>
      {children}
    </button>
  );
}
