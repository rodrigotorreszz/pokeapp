import React, { useState } from 'react'
import { View } from 'react-native'
import { TextInput, Button } from 'react-native-paper'
import { useDispatch } from 'react-redux'
import { updatePokemon } from '../redux/pokemonSlice'
import { useNavigation, useRoute } from '@react-navigation/native'

export default function EditPokemonScreen() {
  const route = useRoute()
  const { pokemon } = route.params

  const [name, setName] = useState(pokemon.name)
  const [type, setType] = useState(pokemon.type)
  const dispatch = useDispatch()
  const navigation = useNavigation()

  const handleUpdate = () => {
    dispatch(updatePokemon({ ...pokemon, name, type }))
    navigation.goBack()
  }

  return (
    <View style={{ padding: 16 }}>
      <TextInput label="Nombre" value={name} onChangeText={setName} />
      <TextInput label="Tipo" value={type} onChangeText={setType} style={{ marginTop: 8 }} />
      <Button mode="contained" onPress={handleUpdate} style={{ marginTop: 16 }}>
        Actualizar
      </Button>
    </View>
  )
}
