import { createContext, useContext, useEffect, useState } from 'react'
import { INITIAL_RECIPES } from '../data/sampleData'

const RecipeContext = createContext()

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState(() => {
    try {
      const saved = localStorage.getItem('harlem-recipes')
      return saved ? JSON.parse(saved) : INITIAL_RECIPES
    } catch {
      return INITIAL_RECIPES
    }
  })

  useEffect(() => {
    localStorage.setItem('harlem-recipes', JSON.stringify(recipes))
  }, [recipes])

  function addRecipe(recipe) {
    const newRecipe = { ...recipe, id: `recipe-${Date.now()}` }
    setRecipes(prev => [...prev, newRecipe])
    return newRecipe.id
  }

  function updateRecipe(id, data) {
    setRecipes(prev => prev.map(r => r.id === id ? { ...r, ...data } : r))
  }

  function deleteRecipe(id) {
    setRecipes(prev => prev.filter(r => r.id !== id))
  }

  function getRecipe(id) {
    return recipes.find(r => r.id === id)
  }

  return (
    <RecipeContext.Provider value={{ recipes, addRecipe, updateRecipe, deleteRecipe, getRecipe }}>
      {children}
    </RecipeContext.Provider>
  )
}

export const useRecipes = () => useContext(RecipeContext)
