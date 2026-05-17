import "./globals.css";

export const metadata = {
  title: "Karigar Connect — Expert Craftsmanship, Delivered",
  description:
    "Connect directly with verified local karigars, carpenters, electricians, plumbers, and tradespeople for your next project. Experience the warmth of humanized commerce.",
  keywords: [
    "karigar",
    "artisan",
    "craftsman",
    "carpenter",
    "electrician",
    "plumber",
    "marketplace",
    "India",
    "skilled workers",
    "home services",
  ],
  openGraph: {
    title: "Karigar Connect — Expert Craftsmanship, Delivered",
    description:
      "Connect directly with verified local karigars for your next project.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
