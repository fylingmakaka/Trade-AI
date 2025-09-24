// Example Express app to receive TradingView webhook alerts

const express = require('express')
const bodyParser = require('body-parser')
const app = express()
app.use(bodyParser.json())

const PORT = process.env.PORT || 3000
const SECRET = process.env.WEBHOOK_SECRET || 'replace_with_secure'

app.post('/webhook', (req, res) => {
  const secret = req.query.secret || req.headers['x-tradeai-secret']
  if(SECRET && secret !== SECRET){
    return res.status(401).send('unauthorized')
  }
  const alert = req.body
  console.log('Alert received', alert)
  // TODO: check subscription, route to user, send push/email, etc.
  res.json({status:'ok'})
})

app.listen(PORT, ()=> console.log('Webhook receiver listening on', PORT))
