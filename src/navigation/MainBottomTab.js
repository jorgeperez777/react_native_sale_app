import React from 'react';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import HomeScreen from '../screen/HomeScreen';
import CategoriesScreens from '../screen/CategoriesScreens';
const Tab = createNativeBottomTabNavigator();

const MainBottomTab = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="HomeScreen" component={HomeScreen} />
      <Tab.Screen name="CategoriesScreens" component={CategoriesScreens} />
    </Tab.Navigator>
  );
};

export default MainBottomTab;
