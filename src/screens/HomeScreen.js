import React, { useEffect } from 'react'
import { View, ScrollView } from 'react-native'
import { Button } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { setPokemons, deletePokemon } from '../redux/pokemonSlice'
import PokemonCard from '../components/PokemonCard'

export default function HomeScreen() {
  const navigation = useNavigation()
  const dispatch = useDispatch()
  const pokemons = useSelector(state => state.pokemons.list)

  // Simula fetch de datos
  useEffect(() => {
    const fetchPokemons = async () => {
      const data = [
        { id: 1, name: 'Pikachu', type: 'Eléctrico' },
        { id: 2, name: 'Charmander', type: 'Fuego' },
      ]
      dispatch(setPokemons(data))
    }

    fetchPokemons()
  }, [])

  const handleDelete = id => {
    dispatch(deletePokemon(id))
  }

  return (
    <ScrollView style={{ padding: 16 }}>
      <Button icon="plus" mode="contained" onPress={() => navigation.navigate('AddPokemon')}>
        Agregar Pokémon
      </Button>

      {pokemons.map(pokemon => (
        <PokemonCard
          key={pokemon.id}
          pokemon={pokemon}
          onEdit={() => navigation.navigate('EditPokemon', { pokemon })}
          onDelete={handleDelete}
        />
      ))}
    </ScrollView>
  )
}
