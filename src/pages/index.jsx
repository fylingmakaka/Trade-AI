import Link from 'next/link'

export default function Home(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 font-sans">
      <header className="max-w-6xl mx-auto p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Trade.AI</h1>
        <nav className="space-x-4">
          <Link href="/product"><a className="px-4 py-2 rounded border">Product</a></Link>
          <Link href="/dashboard"><a className="px-4 py-2 rounded bg-black text-white">Get Access</a></Link>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6 text-center">
        <h2 className="text-4xl font-extrabold leading-tight">AI-powered TradingView signals for serious traders</h2>
        <p className="mt-4 text-lg text-slate-700">Realtime trend detection, volatility scanners, and automated risk levels — built for TradingView and deployable in minutes.</p>

        <div className="mt-8 flex justify-center gap-4">
          <Link href="/dashboard"><a className="px-6 py-3 rounded shadow bg-black text-white">Get Access</a></Link>
          <Link href="/product"><a className="px-6 py-3 rounded border">See Features</a></Link>
        </div>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Feature title="Signal Accuracy" desc="Composite trend and momentum models, live alerts." />
          <Feature title="Risk Management" desc="Auto stop/target levels based on ATR and liquidity." />
          <Feature title="Easy Setup" desc="TradingView script + webhook alerts to your dashboard." />
        </section>

      </main>

      <footer className="mt-20 p-6 text-center text-sm text-slate-500">© Trade.AI — Prototype</footer>
    </div>
  )
}

function Feature({title, desc}){
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-slate-600">{desc}</p>
    </div>
  )
}
