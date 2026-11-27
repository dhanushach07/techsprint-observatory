import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { UserProvider } from "../context/UserContext";
import { ObservatoryProvider } from "../context/ObservatoryContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Observatory // Endpoint Security & Telemetry Twin",
  description: "Spatial radial telemetry visualizer and real-time process manager inspired by modern observability platforms.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f4f4f6] text-[#111111]">
        <UserProvider>
          <ObservatoryProvider>
            {children}
          </ObservatoryProvider>
        </UserProvider>
      </body>
    </html>
  );
}
