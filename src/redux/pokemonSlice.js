import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  list: [],
}

export const pokemonSlice = createSlice({
  name: 'pokemons',
  initialState,
  reducers: {
    setPokemons: (state, action) => {
      state.list = action.payload
    },
    addPokemon: (state, action) => {
      state.list.push(action.payload)
    },
    updatePokemon: (state, action) => {
      const index = state.list.findIndex(p => p.id === action.payload.id)
      if (index !== -1) state.list[index] = action.payload
    },
    deletePokemon: (state, action) => {
      state.list = state.list.filter(p => p.id !== action.payload)
    },
  },
})

export const { setPokemons, addPokemon, updatePokemon, deletePokemon } = pokemonSlice.actions
export default pokemonSlice.reducer
