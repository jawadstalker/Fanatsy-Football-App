import "./global.css";
import React, { useCallback, useEffect, useRef } from "react";
import { View } from "react-native";
import { NavigationContainer, DarkTheme, NavigationState } from "@react-navigation/native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { RootTabs } from "@/navigation/RootTabs";
import { useAppFonts } from "@/theme/useAppFonts";
import { colors } from "@/theme/tokens";
import { useTeamStore } from "@/store/useTeamStore";
import { CURRENT_GAMEWEEK, configureGameweek } from "@/config/gameweek";
import { fetchGameweekConfig } from "@/api/gameweek";
import { useAuthStore } from "@/store/useAuthStore";
import { usePrefsStore } from "@/store/usePrefsStore";
import { THEMES } from "@/theme/themes";
import { vars } from "nativewind";

SplashScreen.preventAutoHideAsync();


export default function App() {
  const fontsLoaded = useAppFonts();
  const syncGameweek = useTeamStore((s) => s.syncGameweek);
  const restoreSession = useAuthStore((s) => s.restoreSession);

  const theme = usePrefsStore((s) => s.theme);
  const navState = useRef<NavigationState>();

  Object.assign(colors, THEMES[theme]);
  const themeVars = vars(Object.fromEntries(
    Object.entries(THEMES[theme]).map(([k, v]) => [
      `--${k.toLowerCase()}`,
      [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)).join(" "),
    ])
  ));
  const navTheme = {
    ...DarkTheme,
    dark: theme !== "day",
    colors: { ...DarkTheme.colors, background: colors.base, card: colors.surface, border: colors.line, primary: colors.turf, text: colors.ink },
  };

  useEffect(() => {
    let cancelled = false;

    const sync = async () => {
      try {
        const remote = await fetchGameweekConfig();
        if (!cancelled && remote) configureGameweek(remote);
        if (!cancelled) syncGameweek(remote?.currentGameweek ?? CURRENT_GAMEWEEK);
      } catch {
        if (!cancelled) syncGameweek(CURRENT_GAMEWEEK);
      }
    };

    restoreSession();
    sync();
    return () => {
      cancelled = true;
    };
  }, [restoreSession, syncGameweek]);

  const onLayout = useCallback(async () => {
    if (fontsLoaded) await SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: colors.base }}
        onLayout={onLayout}
      >
        <StatusBar style={theme === "day" ? "dark" : "light"} />
        <NavigationContainer
          key={theme}
          theme={navTheme}
          initialState={navState.current}
          onStateChange={(state) => { navState.current = state; }}
        >
          <View style={[{ flex: 1, backgroundColor: colors.base }, themeVars]}>
            <RootTabs />
          </View>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
