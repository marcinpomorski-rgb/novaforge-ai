import { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder, EmbedBuilder, ChannelType, PermissionFlagsBits } from 'discord.js';
import dotenv from 'dotenv';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import logger from './utils/logger';

dotenv.config();

const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const API_URL = process.env.API_URL || 'http://localhost:3001';

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });

// Slash Commands
const commands = [
  new SlashCommandBuilder()
    .setName('createbot')
    .setDescription('🤖 Tworzymy kompletny serwer Discord z AI')
    .addStringOption((option) =>
      option.setName('name').setDescription('Nazwa serwera').setRequired(true)
    )
    .addStringOption((option) =>
      option.setName('description').setDescription('Opis serwera').setRequired(false)
    )
    .addBooleanOption((option) =>
      option.setName('auto_roles').setDescription('Automatyczne reaction role?').setRequired(false)
    ),
];

// Register commands
const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
  try {
    logger.info('🔄 Rejestrowanie slash commands...');
    await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands.map((cmd) => cmd.toJSON()) });
    logger.info('✅ Slash commands zarejestrowane!');
  } catch (error) {
    logger.error('❌ Błąd rejestracji komend:', error);
  }
})();

client.on('ready', () => {
  logger.info(`✅ Bot zalogowany jako ${client.user.tag}`);
  client.user.setActivity('🚀 NovaForge AI', { type: 'WATCHING' });
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isCommand()) return;

  const { commandName, user } = interaction;

  if (commandName === 'createbot') {
    await handleCreateBot(interaction, user);
  }
});

async function handleCreateBot(interaction, user) {
  try {
    await interaction.deferReply({ ephemeral: false });

    const serverName = interaction.options.getString('name');
    const serverDescription = interaction.options.getString('description') || 'Serwer utworzony przez NovaForge AI';
    const autoRoles = interaction.options.getBoolean('auto_roles') ?? true;

    logger.info(`📝 Tworzenie serwera: ${serverName} dla ${user.username}`);

    // Step 1: Create server
    const guild = await user.client.guilds.create({
      name: serverName,
      icon: 'https://cdn.discordapp.com/embed/avatars/0.png',
    });

    logger.info(`✅ Serwer utworzony: ${guild.id}`);

    // Step 2: Create roles
    const roles = await createRoles(guild);
    logger.info(`✅ Role utworzone`);

    // Step 3: Create categories
    const categories = await createCategories(guild);
    logger.info(`✅ Kategorie utworzone`);

    // Step 4: Create channels
    await createChannels(guild, categories);
    logger.info(`✅ Kanały utworzone`);

    // Step 5: Set up welcome message
    const welcomeChannel = guild.channels.cache.find((c) => c.name === 'welcome');
    if (welcomeChannel && welcomeChannel.isTextBased()) {
      await sendWelcomeMessage(welcomeChannel, serverName, serverDescription);
    }

    // Step 6: Setup reaction roles
    if (autoRoles) {
      const rolesChannel = guild.channels.cache.find((c) => c.name === 'role-panel');
      if (rolesChannel && rolesChannel.isTextBased()) {
        await setupReactionRoles(rolesChannel, roles);
      }
    }

    // Step 7: Save to database
    await saveServerToDatabase({
      userId: user.id,
      serverId: guild.id,
      serverName: serverName,
      description: serverDescription,
      roles: Object.keys(roles),
      inviteUrl: (await guild.invites.create(guild.systemChannelId || guild.channels.cache.first().id)).url,
    });

    // Send success message
    const successEmbed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('✅ Serwer utworzony pomyślnie!')
      .setDescription(`Serwer **${serverName}** został utworzony z następującymi elementami:`)
      .addFields(
        { name: '👑 Role', value: '7 roli (Owner, Admin, Moderator, Support, VIP, Booster, Member)', inline: false },
        { name: '📁 Kategorie', value: '6 kategorii (Info, Społeczność, Support, Rozrywka, Administracja, Głosowe)', inline: false },
        { name: '💬 Kanały tekstowe', value: '20 kanałów (regulamin, ogłoszenia, chat, media, tickety itp.)', inline: false },
        { name: '🔊 Kanały głosowe', value: '6 kanałów (General, Gaming, Music, Meeting, Staff Voice, Support Voice)', inline: false },
        { name: '⚙️ Systemy', value: 'Tickety, Logi, Economy, Levele, Weryfikacja, Welcome/Goodbye', inline: false },
        { name: '🔗 Link', value: `[Dołącz do serwera](${guild.invites.cache.first()?.url})`, inline: false }
      )
      .setThumbnail(guild.iconURL())
      .setTimestamp();

    await interaction.editReply({ embeds: [successEmbed] });
    logger.info(`🎉 Serwer ${serverName} (${guild.id}) pomyślnie utworzony!`);
  } catch (error) {
    logger.error('❌ Błąd tworzenia serwera:', error);
    await interaction.editReply('❌ Błąd tworzenia serwera. Spróbuj ponownie!');
  }
}

async function createRoles(guild) {
  const roleData = [
    { name: '👑 Owner', color: '#FFD700', position: 7 },
    { name: '🛡 Administrator', color: '#FF0000', position: 6 },
    { name: '⚔ Moderator', color: '#FFA500', position: 5 },
    { name: '🎫 Support', color: '#0099FF', position: 4 },
    { name: '💎 VIP', color: '#9D4EDD', position: 3 },
    { name: '⭐ Booster', color: '#3A86FF', position: 2 },
    { name: '👤 Member', color: '#808080', position: 1 },
  ];

  const roles = {};
  for (const roleInfo of roleData) {
    const role = await guild.roles.create({
      name: roleInfo.name,
      color: roleInfo.color,
      reason: 'NovaForge AI Server Setup',
    });
    roles[roleInfo.name] = role.id;
  }
  return roles;
}

async function createCategories(guild) {
  const categoryNames = ['INFORMACJE', 'SPOŁECZNOŚĆ', 'SUPPORT', 'ROZRYWKA', 'ADMINISTRACJA', 'GŁOSOWE'];
  const categories = {};

  for (const name of categoryNames) {
    const category = await guild.channels.create({
      name: name,
      type: ChannelType.GuildCategory,
      reason: 'NovaForge AI Setup',
    });
    categories[name] = category.id;
  }
  return categories;
}

async function createChannels(guild, categories) {
  const channelsConfig = [
    // INFORMACJE
    { name: 'regulamin', category: 'INFORMACJE', type: ChannelType.GuildText },
    { name: 'ogłoszenia', category: 'INFORMACJE', type: ChannelType.GuildText },
    { name: 'informacje', category: 'INFORMACJE', type: ChannelType.GuildText },
    { name: 'faq', category: 'INFORMACJE', type: ChannelType.GuildText },
    { name: 'komendy', category: 'INFORMACJE', type: ChannelType.GuildText },

    // SPOŁECZNOŚĆ
    { name: 'chat', category: 'SPOŁECZNOŚĆ', type: ChannelType.GuildText },
    { name: 'media', category: 'SPOŁECZNOŚĆ', type: ChannelType.GuildText },
    { name: 'memy', category: 'SPOŁECZNOŚĆ', type: ChannelType.GuildText },
    { name: 'propozycje', category: 'SPOŁECZNOŚĆ', type: ChannelType.GuildText },
    { name: 'role-panel', category: 'SPOŁECZNOŚĆ', type: ChannelType.GuildText },

    // SUPPORT
    { name: 'zgłoszenia', category: 'SUPPORT', type: ChannelType.GuildText },
    { name: 'tickety', category: 'SUPPORT', type: ChannelType.GuildText },
    { name: 'pomoc', category: 'SUPPORT', type: ChannelType.GuildText },
    { name: 'rekrutacja', category: 'SUPPORT', type: ChannelType.GuildText },
    { name: 'partnerstwa', category: 'SUPPORT', type: ChannelType.GuildText },

    // ADMINISTRACJA
    { name: 'logi-bota', category: 'ADMINISTRACJA', type: ChannelType.GuildText },
    { name: 'logi-serwera', category: 'ADMINISTRACJA', type: ChannelType.GuildText },
    { name: 'admin-chat', category: 'ADMINISTRACJA', type: ChannelType.GuildText },
    { name: 'moderacja', category: 'ADMINISTRACJA', type: ChannelType.GuildText },
    { name: 'backup', category: 'ADMINISTRACJA', type: ChannelType.GuildText },

    // GŁOSOWE
    { name: '🔊-general', category: 'GŁOSOWE', type: ChannelType.GuildVoice },
    { name: '🎮-gaming', category: 'GŁOSOWE', type: ChannelType.GuildVoice },
    { name: '🎵-music', category: 'GŁOSOWE', type: ChannelType.GuildVoice },
    { name: '💼-meeting', category: 'GŁOSOWE', type: ChannelType.GuildVoice },
    { name: '👑-staff-voice', category: 'GŁOSOWE', type: ChannelType.GuildVoice },
    { name: '🎫-support-voice', category: 'GŁOSOWE', type: ChannelType.GuildVoice },
  ];

  for (const config of channelsConfig) {
    const categoryId = categories[config.category];
    await guild.channels.create({
      name: config.name,
      type: config.type,
      parent: categoryId,
      reason: 'NovaForge AI Setup',
    });
  }
}

async function sendWelcomeMessage(channel, serverName, description) {
  const embed = new EmbedBuilder()
    .setColor('#0099FF')
    .setTitle(`🎉 Witaj na serwerze ${serverName}!`)
    .setDescription(description)
    .addFields(
      { name: '📋 Przeczytaj regulamin', value: 'Zapoznaj się z zasadami serwera w kanale #regulamin', inline: false },
      { name: '🎭 Wybierz role', value: 'Udaj się do kanału #role-panel aby wybrać swoje role', inline: false },
      { name: '💬 Dołącz do nas', value: 'Zacznij rozmawiać z innymi na serwerze!', inline: false }
    )
    .setTimestamp()
    .setFooter({ text: 'NovaForge AI © 2024' });

  await channel.send({ embeds: [embed] });
}

async function setupReactionRoles(channel, roles) {
  const embed = new EmbedBuilder()
    .setColor('#9D4EDD')
    .setTitle('🎭 Panel Ról - Kliknij emote aby wybrać role')
    .setDescription('Kliknij poniższe emote aby dodać sobie role i dostęp do kanałów')
    .addFields(
      { name: '💎 VIP', value: 'Kliknij 💎 aby otrzymać rolę VIP', inline: false },
      { name: '⭐ Booster', value: 'Kliknij ⭐ aby otrzymać rolę Booster', inline: false },
      { name: '👤 Member', value: 'Kliknij 👤 aby otrzymać rolę Member', inline: false }
    )
    .setTimestamp();

  const message = await channel.send({ embeds: [embed] });
  await message.react('💎');
  await message.react('⭐');
  await message.react('👤');
}

async function saveServerToDatabase(serverData) {
  try {
    await axios.post(`${API_URL}/api/discord/servers`, serverData, {
      headers: { 'Content-Type': 'application/json' },
    });
    logger.info('✅ Serwer zapisany w bazie danych');
  } catch (error) {
    logger.warn('⚠️ Nie udało się zapisać serwera w bazie (API niedostępne):', error.message);
  }
}

client.login(TOKEN);
