// ================================================
// 🌿 IVORY CFW — Welcome Bot
//    Discord Coding Store | Claude Powered
// ================================================

const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

// ✅ الإعدادات — هتيجي من Environment Variables (Railway)
const TOKEN = process.env.TOKEN;
const WELCOME_CHANNEL_ID = process.env.WELCOME_CHANNEL_ID; // الروم اللي هتتبعت فيه رسالة الويلكم
const SERVER_LOGO_URL = process.env.SERVER_LOGO_URL || ''; // رابط لوجو السيرفر (اختياري)

// ✅ تشغيل البوت
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

client.once('ready', () => {
    console.log(`✅ البوت شغال: ${client.user.tag}`);
});

// ✅ عند دخول عضو جديد
client.on('guildMemberAdd', async (member) => {
    try {
        // 1️⃣ إعطاء الرول التلقائي
        if (UNVERIFIED_ROLE_ID) {
            await member.roles.add(UNVERIFIED_ROLE_ID).catch(err => {
                console.error('❌ خطأ في إعطاء الرول:', err.message);
            });
        }

        // 2️⃣ بناء رسالة الترحيب
        const embed = new EmbedBuilder()
            .setColor('#9ACD32') // أخضر-ليموني زي اللوجو
            .setTitle(`Welcome To ${member.guild.name}`)
            .setDescription(
                `Hello! <@${member.id}> We Welcome You To The **${member.guild.name}** Server. 🌟\n\n` +
                `Don't Forget To Read The Rules ⬇️\n\n` +
                `Hope To Enjoy With Us 💝`
            )
            .setThumbnail(member.user.displayAvatarURL());

        if (SERVER_LOGO_URL) {
            embed.setImage(SERVER_LOGO_URL);
        }

        embed.setFooter({
            text: `${member.guild.name} | Members: ${member.guild.memberCount}`,
            iconURL: member.guild.iconURL() || undefined
        });

        // 3️⃣ إرسال الرسالة في روم الويلكم
        const channel = await client.channels.fetch(WELCOME_CHANNEL_ID);
        if (channel) {
            await channel.send({ embeds: [embed] });
        } else {
            console.error('❌ روم الويلكم غير موجود — تأكد من WELCOME_CHANNEL_ID');
        }

        console.log(`✅ تم الترحيب بـ ${member.user.tag}`);
    } catch (err) {
        console.error('❌ خطأ في guildMemberAdd:', err);
    }
});

client.login(TOKEN);