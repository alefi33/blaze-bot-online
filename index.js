const fs = require('fs')
const axios = require('axios')

const TOTAL_RODADAS = 20000
const POR_REQUISICAO = 100
const REPETICOES = Math.ceil(TOTAL_RODADAS / POR_REQUISICAO)
const DELAY_MS = 300

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function coletarHistorico() {
  let historico = []

  for (let i = 0; i < REPETICOES; i++) {
    try {
      const response = await axios.get('https://blaze.com/api/roulette_games/recent') // ✅ CORRETO
      const dados = response.data.map(jogo => ({
        color: jogo.color,
        roll: jogo.roll,
        created_at: jogo.created_at,
      }))
      historico.push(...dados)

      console.log(`✔️ Coletado lote ${i + 1}/${REPETICOES}`)
      await delay(DELAY_MS)
    } catch (error) {
      console.error(`❌ Erro no lote ${i + 1}:`, error.message)
      await delay(1000)
    }
  }

  console.log('🔄 Salvando resultados...')
  fs.writeFileSync('historico_blaze.json', JSON.stringify(historico.slice(0, TOTAL_RODADAS), null, 2))
  console.log('✅ Arquivo salvo: historico_blaze.json')
}

coletarHistorico()
