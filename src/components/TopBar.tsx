import React from "react";
import { View, Text } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { usePrefsStore } from "@/store/usePrefsStore";
import { colors } from "@/theme/tokens";

export function TopBar({
  title,
  sub,
  pointsLabel = "GW points",
  points,
}: {
  title: string;
  sub?: string;
  pointsLabel?: string;
  points?: number;
}) {
  const motion = usePrefsStore((s) => s.motion);
  return (
    <View className="px-5 pt-5 pb-5 flex-row items-center justify-between">
      <View className="flex-1 pr-3">
        <Text className="text-[26px] font-display-bold text-ink">{title}</Text>
        {sub ? (
          <Text className="text-xs font-body text-muted mt-0.5" numberOfLines={1}>
            {sub}
          </Text>
        ) : null}
      </View>
      {points !== undefined ? (
        <Animated.View
          key={points}
          entering={motion ? ZoomIn.springify() : undefined}
          className="rounded-2xl px-4 py-1 items-center"
          style={{ backgroundColor: colors.turf, minWidth: 84 }}
        >
          <Text className="text-[30px] font-display-bold" style={{ color: colors.base }}>{points}</Text>
          <Text className="text-[10px] font-body-medium" style={{ color: colors.base }}>{pointsLabel}</Text>
        </Animated.View>
      ) : null}
    </View>
  );
}
