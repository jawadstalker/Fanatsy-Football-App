import React from "react";
import { ScrollView, View, Text, Pressable, Switch } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { AuthForm } from "@/components/AuthForm";
import { useAuthStore } from "@/store/useAuthStore";
import { usePrefsStore } from "@/store/usePrefsStore";
import { THEMES, ThemeName } from "@/theme/themes";
import { colors } from "@/theme/tokens";

export function AccountScreen() {
  const { token, username, loading, error, login, register, logout } = useAuthStore();
  const { theme, motion, setTheme, toggleMotion } = usePrefsStore();
  const [mode, setMode] = React.useState<"login" | "register">("login");
  const enter = (delay: number) => (motion ? FadeInDown.delay(delay) : undefined);

  return (
    <ScrollView className="flex-1" contentContainerStyle={{ paddingVertical: 20 }} keyboardShouldPersistTaps="handled">
      <Text className="px-5 mb-4 text-3xl font-display-bold text-ink">{token ? username : "Account"}</Text>

      <Animated.View entering={enter(0)}>
        {token ? (
          <Pressable onPress={logout} className="mx-5 p-4 rounded-2xl bg-surface">
            <Text className="font-body-medium text-ink">Log out</Text>
          </Pressable>
        ) : (
          <View>
            <AuthForm mode={mode} loading={loading} error={error} onSubmit={mode === "login" ? login : register} />
            <Pressable onPress={() => setMode(mode === "login" ? "register" : "login")} className="p-3 items-center">
              <Text className="text-xs font-body text-muted underline">
                {mode === "login" ? "New here? Create an account" : "Have an account? Sign in"}
              </Text>
            </Pressable>
          </View>
        )}
      </Animated.View>

      <Animated.View entering={enter(80)} className="px-5 mt-6">
        <Text className="text-lg font-display text-ink mb-2">Theme</Text>
        <View className="flex-row gap-2">
          {(Object.keys(THEMES) as ThemeName[]).map((name) => (
            <Pressable
              key={name}
              onPress={() => setTheme(name)}
              accessibilityState={{ selected: theme === name }}
              className="flex-1 items-center rounded-2xl py-3 border-2"
              style={{ backgroundColor: THEMES[name].base, borderColor: theme === name ? colors.turf : colors.line }}
            >
              <Text className="text-xs font-body-medium capitalize" style={{ color: THEMES[name].ink }}>{name}</Text>
            </Pressable>
          ))}
        </View>
      </Animated.View>

      <Animated.View entering={enter(160)} className="mx-5 mt-6 p-4 rounded-2xl bg-surface flex-row items-center justify-between">
        <Text className="font-body-medium text-ink">Animations</Text>
        <Switch value={motion} onValueChange={toggleMotion} trackColor={{ true: colors.turf, false: colors.line }} />
      </Animated.View>
    </ScrollView>
  );
}
