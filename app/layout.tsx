// app/layout.tsx
import "./globals.css";
// import { startDailyQuoteCron } from "@/cron/quoteCron";
import { startDailyQuoteCron } from "../cron/quoteCron";



// This ensures layout runs only ONCE on server
export const metadata = { 
  title: "Daily Quote Cron",
  description: "Sends daily quotes automatically",
};

export default function RootLayout({ children }) {
  // Start cron only once (server side)
  if (typeof global.cronStarted === "undefined") {
    startDailyQuoteCron();
    global.cronStarted = true; //Ensures the cron job starts only once per server instance 
    console.log("Cron started automatically!");
  }

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
