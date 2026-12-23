import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SquadScreen } from "@/screens/SquadScreen";
import { TransfersScreen } from "@/screens/TransfersScreen";
import { FixturesScreen } from "@/screens/FixturesScreen";
import { LeagueScreen } from "@/screens/LeagueScreen";
import { AccountScreen } from "@/screens/AccountScreen";
import { TabBar } from "./TabBar";

const Tab = createBottomTabNavigator();

export function RootTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tab.Screen name="Squad" component={SquadScreen} />
      <Tab.Screen name="Transfers" component={TransfersScreen} />
      <Tab.Screen name="Fixtures" component={FixturesScreen} />
      <Tab.Screen name="League" component={LeagueScreen} />
      <Tab.Screen name="Account" component={AccountScreen} />
    </Tab.Navigator>
  );
}
