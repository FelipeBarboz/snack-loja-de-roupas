import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import AppNavigator from "./appNavigator";
import CartScreen from "../screens/CartScreen";

const Stack = createStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="Tabs"
        component={AppNavigator}
      />

      <Stack.Screen
        name="Cart"
        component={CartScreen}
      />

    </Stack.Navigator>
  );
}