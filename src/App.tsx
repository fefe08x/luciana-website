import { profile } from './data/profile'

function App() {
  return (
    <main className="min-h-screen bg-cream px-6 py-16 text-ink">
      <p className="text-sm tracking-[0.2em] text-sage-dark uppercase">
        {profile.fullName}
      </p>
    </main>
  )
}

export default App
