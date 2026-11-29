
function App() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 p-6">

      <h1 className="text-5xl font-bold text-primary">
        شفاف
      </h1>

      <p className="text-lg text-muted">
        عقارات موثوقة وأسعار واضحة
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <button className="bg-primary text-white px-8 py-3 rounded-xl hover:bg-primary-hover transition-colors">
          تصفح العقارات
        </button>

        <button className="bg-secondary text-text px-8 py-3 rounded-xl hover:bg-secondary-hover transition-colors">
          أضف عقارك
        </button>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 shadow-md w-full max-w-sm">
        <h2 className="text-xl font-bold text-primary">
          شقة للإيجار
        </h2>

        <p className="text-muted mt-2">
          حي الدعتور - اللاذقية
        </p>

        <p className="text-success font-bold mt-3">
          العقار متاح
        </p>
      </div>

    </main>
  )
}

export default App
