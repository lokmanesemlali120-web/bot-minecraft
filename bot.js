const mineflayer = require('mineflayer')

function createBot() {
  const bot = mineflayer.createBot({
    host: 'roknedineMC4.aternos.me',
    port: 27165,
    username: 'AFK_Bot_' + Math.floor(Math.random() * 1000),
    version: '1.21'
  })

  bot.on('spawn', () => {
    console.log('✅ البوت دخل السيرفر!')

    // القفز كل 5 ثواني
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 5000)
  })

  bot.on('end', () => {
    console.log('❌ انقطع الاتصال... إعادة المحاولة')
    setTimeout(createBot, 5000)
  })

  bot.on('error', (err) => {
    console.log('⚠️ خطأ:', err.message)
  })
}

createBot()