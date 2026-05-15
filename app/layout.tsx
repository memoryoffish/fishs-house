import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fish's House",
  description: "Placeholder app — MVP work layers on top.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
