import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { NavigationContainer } from '@react-navigation/native'
import HomeScreen from '../screens/HomeScreen'
import AddPokemonScreen from '../screens/AddPokemonScreen'
import EditPokemonScreen from '../screens/EditPokemonScreen'

const Stack = createStackNavigator()

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddPokemon" component={AddPokemonScreen} />
        <Stack.Screen name="EditPokemon" component={EditPokemonScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

