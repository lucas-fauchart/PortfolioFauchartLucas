import { Geist, Geist_Mono } from "next/font/google";
import { Provider } from "../components/ui/provider"
import "./globals.css";
import BarreNavigation from "../components/ui/barreNavigation"
import PiedPage from "@/components/ui/piedPage";
import FondParticule from "../components/ui/fondParticule"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "FAUCHART Lucas - Portfolio developpeur d'application web/mobile",
  description: "Portfolio de FAUCHART Lucas",
  icons: {
    icon: "/images/lf.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Provider>
          <BarreNavigation/>
            {children}
          <PiedPage/>    
        </Provider>
      </body>
    </html>
  );
}