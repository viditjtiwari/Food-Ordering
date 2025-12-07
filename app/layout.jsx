import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});
const playfair = Playfair_Display({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-playfair",
});
export default function RootLayout({ children, }) {
    return (<html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>);
}
export const metadata = {
    generator: 'v0.dev'
};
