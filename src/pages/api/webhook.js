export default async function handler(req, res){
  if(req.method !== 'POST'){
    return res.status(405).json({msg:'POST only'})
  }
  const payload = req.body
  const secret = req.query.secret || req.headers['x-tradeai-secret']
  if(process.env.WEBHOOK_SECRET && secret !== process.env.WEBHOOK_SECRET){
    return res.status(401).json({msg:'invalid secret'})
  }
  console.log('TradingView alert received:', payload)
  // TODO: verify user subscription status before delivering signals
  res.json({status:'ok'})
}
