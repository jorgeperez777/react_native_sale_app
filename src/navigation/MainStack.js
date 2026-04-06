import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainBottomTab from './MainBottomTab';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="MainBottomTab" component={MainBottomTab} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainStack;
