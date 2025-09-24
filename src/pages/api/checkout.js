import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()
  const {priceId} = req.body
  try{
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [{price: priceId, quantity:1}],
      success_url: process.env.SUCCESS_URL || 'https://yourdomain.com/dashboard',
      cancel_url: process.env.CANCEL_URL || 'https://yourdomain.com/product'
    })
    res.json({id: session.id})
  }catch(e){
    res.status(500).json({error:e.message})
  }
}
