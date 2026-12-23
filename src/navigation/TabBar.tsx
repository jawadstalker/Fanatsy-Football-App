import React from "react";
import { View, Text, Pressable } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Shirt, Repeat2, Trophy, CalendarDays, User } from "lucide-react-native";
import Animated, { useAnimatedStyle, withSpring } from "react-native-reanimated";
import { usePrefsStore } from "@/store/usePrefsStore";
import { colors } from "@/theme/tokens";

const ICONS: Record<string, typeof Shirt> = {
  Squad: Shirt,
  Transfers: Repeat2,
  Fixtures: CalendarDays,
  League: Trophy,
  Account: User,
};

const LABELS: Record<string, string> = {
  Squad: "Squad",
  Transfers: "Market",
  Fixtures: "Fixtures",
  League: "Leagues",
  Account: "Account",
};

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const motion = usePrefsStore((s) => s.motion);
  const [width, setWidth] = React.useState(0);
  const tabWidth = width / state.routes.length;
  const indicator = useAnimatedStyle(() => {
    const x = state.index * tabWidth;
    return { transform: [{ translateX: motion ? withSpring(x, { damping: 16 }) : x }] };
  }, [state.index, tabWidth, motion]);

  return (
    <View className="px-4 pt-2 pb-2" style={{ backgroundColor: colors.base }}>
      <View
        className="flex-row items-center rounded-[22px] p-1.5 border"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.line,
          shadowColor: "#000",
          shadowOpacity: 0.22,
          shadowRadius: 14,
          shadowOffset: { width: 0, height: -4 },
          elevation: 12,
        }}
      >
        <View
          style={{ position: "absolute", top: 6, bottom: 6, left: 6, right: 6 }}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
          pointerEvents="none"
        >
          <Animated.View className="rounded-2xl h-full" style={[{ width: tabWidth, backgroundColor: colors.turf }, indicator]} />
        </View>
        {state.routes.map((route, index) => {
          const isActive = state.index === index;
          const Icon = ICONS[route.name] ?? Shirt;
          const tint = isActive ? colors.base : colors.muted;
          return (
            <Pressable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              className="flex-1 items-center justify-center rounded-2xl py-2.5"
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={LABELS[route.name] ?? route.name}
            >
              <Icon size={19} strokeWidth={isActive ? 2.4 : 1.8} color={tint} />
              <Text
                className="text-[10px] mt-1"
                style={{ color: tint, fontFamily: isActive ? "Vazirmatn_700Bold" : "Vazirmatn_500Medium" }}
              >
                {LABELS[route.name] ?? route.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
