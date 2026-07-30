import 'dotenv/config';
import {REST,Routes,SlashCommandBuilder} from 'discord.js';
const cmd=[new SlashCommandBuilder().setName('verify').setDescription('Verify')].map(c=>c.toJSON());
const rest=new REST({version:'10'}).setToken(process.env.TOKEN);
await rest.put(Routes.applicationGuildCommands(process.env.CLIENT_ID,process.env.GUILD_ID),{body:cmd});
console.log('Deployed');
