import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Control centre",
  robots: { index: false, follow: false, nocache: true },
};

export default function ControlCentreLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-body">{children}</div>;
}
