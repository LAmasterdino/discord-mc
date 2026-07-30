import 'dotenv/config';
import {Client,GatewayIntentBits,Events,ModalBuilder,TextInputBuilder,TextInputStyle,ActionRowBuilder,InteractionType} from 'discord.js';
const c=new Client({intents:[GatewayIntentBits.Guilds,GatewayIntentBits.GuildMembers]});
c.on(Events.InteractionCreate, async i=>{
 if(i.isChatInputCommand()&&i.commandName==='verify'){
  const m=new ModalBuilder().setCustomId('verifyModal').setTitle('Minecraft Verifizierung');
  const t=new TextInputBuilder().setCustomId('mc').setLabel('Minecraft-Name').setStyle(TextInputStyle.Short).setMinLength(3).setMaxLength(16).setRequired(true);
  m.addComponents(new ActionRowBuilder().addComponents(t)); return i.showModal(m);
 }
 if(i.type===InteractionType.ModalSubmit&&i.customId==='verifyModal'){
  const name=i.fields.getTextInputValue('mc').trim();
  try{await i.member.setNickname(name); await i.reply({content:`✅ Nickname auf ${name} gesetzt.`,ephemeral:true});}
  catch(e){await i.reply({content:'❌ Nickname konnte nicht geändert werden. Prüfe Berechtigungen und Rollen.',ephemeral:true});}
 }
});
c.login(process.env.TOKEN);
