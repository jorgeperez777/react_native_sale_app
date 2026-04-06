import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainBottomTab from './MainBottomTab';
import { NavigationContainer } from '@react-navigation/native';
import ProductDetailScreen from '../screen/ProductDetailScreen';

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="MainBottomTab" component={MainBottomTab} />
        <Stack.Screen
          name="ProductDetailScreen"
          component={ProductDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainStack;
