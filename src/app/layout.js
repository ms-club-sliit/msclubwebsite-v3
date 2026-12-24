import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

// Site-wide defaults. Each page exports its own `metadata` with a short `title`,
// which the template turns into e.g. "Events | MS Club of SLIIT".
export const metadata = {
  title: {
    default: "MS Club of SLIIT",
    template: "%s | MS Club of SLIIT",
  },
  description:
    "A volunteer-driven student community aiming to bridge the skill gap between an undergraduate and an industry professional.",
  applicationName: "MS Club of SLIIT",
  openGraph: {
    siteName: "MS Club of SLIIT",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  const themeScript = `
    (function () {
      try {
        var savedTheme = localStorage.getItem("theme");
        var systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        var theme = savedTheme || (systemPrefersDark ? "dark" : "light");
        document.documentElement.setAttribute("data-theme", theme);
        document.documentElement.classList.toggle("dark", theme === "dark");
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
