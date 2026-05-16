import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Feature Deprecation Cost Calculator",
  description: "Calculate customer impact of feature deprecations. Analyze usage data and estimate churn and revenue loss before removing features."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e188e5c5-502e-455e-bd71-1ea8c9fc3971"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
