import  cron from 'node-cron';
import { transporter } from '../lib/mailer';    //This transporter is responsible for actually sending emails (usually created using nodemailer)
import { quotes } from '../../quotes';
// import { quotes } from '../../quotes';

export function startDailyQuoteCron() {
    console.log("Cron job started"); 
    console.log("MAIL_USER:", process.env.MAIL_USER);
console.log("MAIL_PASS:", process.env.MAIL_PASS ? "Loaded" : "Missing");

    cron.schedule("*/5 * * * * *", async () => { //Schedules a task to run every 5 minutes
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]; //Selects one random quotes from the array
        await transporter.sendMail({ //sends an email using the transporter
           from: `Daily Quotes <${process.env.MAIL_USER}>`, //Sets the sender name and email address
           password: process.env.MAIL_PASS,
to: process.env.TO_EMAIL, //Defines the receiver email
subject: 'Your Daily Quote',
text: randomQuote,

        });
        console.log('Daily quote sent:', randomQuote);
    });
}   