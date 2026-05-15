import { useState } from 'react'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { RecipeProvider } from './context/RecipeContext'
import Header from './components/Header'
import HomeScreen from './components/HomeScreen'
import RecipeDetail from './components/RecipeDetail'
import UploadModal from './components/UploadModal'

function AppContent() {
  const { dark } = useTheme()
  const [selectedId, setSelectedId] = useState(null)
  const [adding, setAdding] = useState(false)

  return (
    <div className={`min-h-screen ${dark ? 'bg-harlem-dark text-white' : 'bg-harlem-cream text-harlem-dark'}`}>
      <Header
        onAdd={() => setAdding(true)}
        onHome={() => setSelectedId(null)}
      />
      <main className="pb-16">
        {selectedId
          ? <RecipeDetail recipeId={selectedId} onBack={() => setSelectedId(null)} />
          : <HomeScreen onSelect={setSelectedId} />}
      </main>
      {adding && <UploadModal recipe={null} onClose={() => setAdding(false)} />}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <RecipeProvider>
        <AppContent />
      </RecipeProvider>
    </ThemeProvider>
  )
}
