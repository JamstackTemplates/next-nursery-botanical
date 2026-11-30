import type { ReactNode } from 'react';

function AddressLine({ children }: { children: ReactNode }) {
  return <span className="block">{children}</span>;
}

const yardAddress: ReactNode = (
  <>
    <AddressLine>The yard on York Street, a short walk from the Denver Botanic Gardens</AddressLine>
    <AddressLine>Denver, CO 80206</AddressLine>
  </>
);

export function YardAddress({ className }: { className?: string }) {
  if (!yardAddress) return null;
  return <address className={className}>{yardAddress}</address>;
}
