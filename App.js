import {View, Text} from 'react-native'
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import ListaLivros from './src/screens/ListaLivros.js'
import DetalhesLivros from './src/screens/DetalhesLivros.js'

const Stack = createStackNavigator();

const App = () =>{
  return (
  <NavigationContainer>
  <Stack.Navigator
     initialRouteName= "ListaLivros">
     <Stack.Screen
     name="ListaLivros"
     component={ListaLivros}/>
     <Stack.Screen
     name="DetalhesLivros"
     component={DetalhesLivros}/>
  </Stack.Navigator>
  </NavigationContainer>
  )
}

export default App;