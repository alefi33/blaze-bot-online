const fs = require('fs')

function rastrearPadroes() {
  try {
    const historico = JSON.parse(fs.readFileSync('./historico_blaze.json'))

    const cores = historico.map(j => {
      if (j.color === 0) return 'vermelho'
      if (j.color === 1) return 'preto'
      if (j.color === 2) return 'branco'
    })

    console.log('\n📊 RASTREAMENTO DE PADRÕES:')
    let sequenciaAtual = [cores[0]]
    let triploPreto = 0
    let brancoAposX = []
    let alternancias = 0

    for (let i = 1; i < cores.length; i++) {
      if (cores[i] === cores[i - 1]) {
        sequenciaAtual.push(cores[i])
      } else {
        if (sequenciaAtual.length >= 3 && sequenciaAtual[0] === 'preto') {
          triploPreto++
        }
        if (cores[i] !== cores[i - 1]) {
          alternancias++
        }
        sequenciaAtual = [cores[i]]
      }

      if (cores[i] === 'branco') {
        brancoAposX.push(i)
      }
    }

    console.log(`▶️ 3 pretos seguidos: ${triploPreto}`)
    console.log(`🔁 Alternâncias: ${alternancias}`)
    console.log(`⚪ Brancos totais: ${brancoAposX.length}`)

  } catch (e) {
    console.error('❌ Erro ao rastrear padrões:', e.message)
  }
}

rastrearPadroes()
