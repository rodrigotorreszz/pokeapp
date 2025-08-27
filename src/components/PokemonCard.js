import React from 'react'
import { View } from 'react-native'
import { Card, Button, Text } from 'react-native-paper'

export default function PokemonCard({ pokemon, onEdit, onDelete }) {
  return (
    <Card style={{ marginVertical: 8 }}>
      <Card.Title title={pokemon.name} subtitle={`Tipo: ${pokemon.type}`} />
      <Card.Actions>
        <Button onPress={() => onEdit(pokemon)}>Editar</Button>
        <Button onPress={() => onDelete(pokemon.id)} color="red">Eliminar</Button>
      </Card.Actions>
    </Card>
  )
}
