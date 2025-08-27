import React, { useState } from 'react'
import { View } from 'react-native'
import { TextInput, Button } from 'react-native-paper'
import { useDispatch } from 'react-redux'
import { addPokemon } from '../redux/pokemonSlice'
import { useNavigation } from '@react-navigation/native'

export default function AddPokemonScreen() {
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const dispatch = useDispatch()
  const navigation = useNavigation()

  const handleAdd = () => {
    const newPokemon = {
      id: Date.now(),
      name,
      type,
    }

    dispatch(addPokemon(newPokemon))
    navigation.goBack()
  }

  return (
    <View style={{ padding: 16 }}>
      <TextInput label="Nombre" value={name} onChangeText={setName} />
      <TextInput label="Tipo" value={type} onChangeText={setType} style={{ marginTop: 8 }} />
      <Button mode="contained" onPress={handleAdd} style={{ marginTop: 16 }}>
        Agregar
      </Button>
    </View>
  )
}
