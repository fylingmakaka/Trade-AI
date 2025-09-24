import Link from 'next/link'

export default function Product(){
  const tiers = [
    {name:'Pro Monthly', price:'€69/mo', bullets:['Realtime signals','Email alerts','Basic scanners']},
    {name:'Pro Annual', price:'€597/yr', bullets:['All Pro features','Priority support','VIP scanners']},
    {name:'Founders', price:'€297 one-time', bullets:['Lifetime access','Private group','Founders tag']}
  ]

  async function startCheckout(priceId){
    try{
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({priceId})
      })
      const data = await res.json()
      if(data.id){
        // Redirect to Stripe Checkout (client-side)
        const stripeJs = await (await import('@stripe/stripe-js')).loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
        await stripeJs.redirectToCheckout({sessionId: data.id})
      } else {
        alert('Checkout error: ' + (data.error || 'unknown'))
      }
    }catch(e){
      alert('Checkout failed: ' + e.message)
    }
  }

  return (
    <div className="min-h-screen p-8 bg-slate-50">
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Trade.AI — Pricing</h2>
        <Link href="/"><a className="text-slate-600">Home</a></Link>
      </header>

      <main className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
        {tiers.map(t => (
          <div key={t.name} className="p-6 bg-white rounded-lg shadow">
            <h3 className="text-xl font-semibold">{t.name}</h3>
            <p className="mt-2 text-2xl font-bold">{t.price}</p>
            <ul className="mt-4 space-y-2 text-slate-600">
              {t.bullets.map(b=> <li key={b}>• {b}</li>)}
            </ul>
            <button onClick={()=> startCheckout('price_replace_me')} className="mt-6 inline-block px-4 py-2 bg-black text-white rounded">Buy</button>
          </div>
        ))}
      </main>
    </div>
  )
}
