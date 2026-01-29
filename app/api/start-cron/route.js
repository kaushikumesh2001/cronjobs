import { startDailyQuoteCron } from "../../../cron/quoteCron";

// import { startDailyQuoteCron } from "../../../cron/quoteCron";
let cronStarted = false;
export async function GET() {
  if (!cronStarted) {
    startDailyQuoteCron();
    cronStarted = true;
    return new Response("Cron job started");
  } else {
    return new Response("Cron job is already running");
  }     
}