import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700"], 
  variable: "--font-manrope",
});


export const metadata = {
  title: "Landing Page",
  description: "Strategic landing pages",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* General Sans via CDN */}
        <link
          href="https://fonts.cdnfonts.com/css/general-sans"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${manrope.variable} antialiased`}
      >
        
        {children}
      </body>
    </html>
  );
}
