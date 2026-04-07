import { Telegraf } from "telegraf";

const tgToken = process.env.BOT_TOKEN;
if(!tgToken){
    throw new Error("Token not found!")
}

 export const bot:Telegraf = new Telegraf(tgToken)
 bot.launch()