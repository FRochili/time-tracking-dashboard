import { Rubik } from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["300", "400", "500"]
});

export const metadata = {
  title: "Time Tracking Dashboard",
  description: "Frontend Mentor Challenge",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Fixed the double body and the typo here */}
      <body className={`${rubik.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}