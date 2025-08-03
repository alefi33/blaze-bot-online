const express = require('express')
const cors = require('cors')
const fs = require('fs')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())

app.get('/historico', (req, res) => {
  try {
    const historico = JSON.parse(fs.readFileSync('./historico_blaze.json'))
    res.json(historico)
  } catch (e) {
    res.status(500).json({ erro: 'Erro ao carregar histórico' })
  }
})

app.listen(PORT, () => {
  console.log(`✅ API de histórico rodando em http://localhost:${PORT}/historico`) // ✅ LINK CORRETO
})
