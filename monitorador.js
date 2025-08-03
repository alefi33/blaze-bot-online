const fs = require('fs')

function detectarMudancas() {
  try {
    const historico = JSON.parse(fs.readFileSync('./historico_blaze.json'))

    const cores = historico.map(j => {
      if (j.color === 0) return 'vermelho'
      if (j.color === 1) return 'preto'
      if (j.color === 2) return 'branco'
    })

    const total = cores.length
    const contagem = {
      vermelho: cores.filter(c => c === 'vermelho').length,
      preto: cores.filter(c => c === 'preto').length,
      branco: cores.filter(c => c === 'branco').length,
    }

    const porcentagem = {
      vermelho: (contagem.vermelho / total * 100).toFixed(2),
      preto: (contagem.preto / total * 100).toFixed(2),
      branco: (contagem.branco / total * 100).toFixed(2),
    }

    console.log('\n🧠 MONITORAMENTO DE MUDANÇAS:')
    console.log(`🔴 Vermelho: ${porcentagem.vermelho}%`)
    console.log(`⚫ Preto: ${porcentagem.preto}%`)
    console.log(`⚪ Branco: ${porcentagem.branco}%`)

    if (porcentagem.branco > 2.0) {
      console.log('⚠️ Muito branco! Possível mudança no algoritmo!')
    }

    if (porcentagem.vermelho < 46 || porcentagem.preto < 46) {
      console.log('⚠️ Padrão irregular detectado!')
    }

  } catch (e) {
    console.error('❌ Erro ao processar histórico:', e.message)
  }
}

detectarMudancas()
