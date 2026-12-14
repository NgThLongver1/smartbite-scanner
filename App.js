import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ScannerScreen from './screens/ScannerScreen';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import SavedFoodsScreen from './screens/SavedFoodsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Scanner"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Scanner" component={ScannerScreen} />
        <Stack.Screen name="Details" component={ProductDetailsScreen} />
        <Stack.Screen name="SavedFoods" component={SavedFoodsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}