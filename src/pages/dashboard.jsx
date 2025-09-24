export default function Dashboard(){
  return (
    <div className="min-h-screen p-8">
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Your Trade.AI Dashboard</h2>
      </header>

      <main className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
        <h3 className="font-semibold">Quick start</h3>
        <ol className="mt-4 list-decimal pl-6 text-slate-700">
          <li>Open TradingView and add the provided Pine Script(s) from the 'pine' folder.</li>
          <li>Apply settings: timeframe, alerts, risk size.</li>
          <li>Create an alert and set webhook to your dashboard endpoint.</li>
        </ol>

        <section className="mt-6">
          <h4 className="font-semibold">Webhook Receiver</h4>
          <pre className="mt-2 bg-slate-100 p-3 rounded text-sm">https://yourdomain.com/api/webhook?secret=YOUR_SECRET</pre>
        </section>
      </main>
    </div>
  )
}
