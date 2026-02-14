import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { format, formatDistanceToNow } from "date-fns";
import { colors, radii, shadows, spacing, typography } from "../constants/theme";
import type { ScanRecord } from "../types";

interface LastScanCardProps {
  scan: ScanRecord;
}

export function LastScanCard({ scan }: LastScanCardProps) {
  const [relativeTime, setRelativeTime] = useState(() =>
    formatDistanceToNow(new Date(scan.timestamp), { addSuffix: true })
  );

  useEffect(() => {
    setRelativeTime(
      formatDistanceToNow(new Date(scan.timestamp), { addSuffix: true })
    );

    const interval = setInterval(() => {
      setRelativeTime(
        formatDistanceToNow(new Date(scan.timestamp), { addSuffix: true })
      );
    }, 60_000);

    return () => clearInterval(interval);
  }, [scan.timestamp]);

  const exactTime = format(new Date(scan.timestamp), "MMM d, yyyy 'at' h:mm a");

  return (
    <Animated.View
      entering={FadeInDown.duration(500).springify()}
      style={styles.container}
    >
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.successIcon}>
            <View style={styles.checkmark}>
              <View style={styles.checkmarkShort} />
              <View style={styles.checkmarkLong} />
            </View>
          </View>
          <Text style={styles.headerTitle}>Last Accessed</Text>
        </View>

        <Animated.Text
          entering={FadeInUp.delay(150).duration(400)}
          style={styles.relativeTime}
        >
          {relativeTime}
        </Animated.Text>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date & Time</Text>
            <Text style={styles.detailValue}>{exactTime}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Case ID</Text>
            <Text style={styles.detailValueMono}>{scan.tagId}</Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing["2xl"],
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing["2xl"],
    ...shadows.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  successIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.successLight,
    alignItems: "center",
    justifyContent: "center",
  },
  checkmark: {
    width: 14,
    height: 10,
    position: "relative",
  },
  checkmarkShort: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: 6,
    height: 2.5,
    backgroundColor: colors.success,
    borderRadius: 1,
    transform: [{ rotate: "45deg" }],
  },
  checkmarkLong: {
    position: "absolute",
    bottom: 1,
    left: 3,
    width: 12,
    height: 2.5,
    backgroundColor: colors.success,
    borderRadius: 1,
    transform: [{ rotate: "-45deg" }],
  },
  headerTitle: {
    ...typography.headline,
    color: colors.textPrimary,
  },
  relativeTime: {
    ...typography.largeTitle,
    color: colors.primary,
    marginBottom: spacing["2xl"],
  },
  detailsContainer: {
    backgroundColor: colors.background,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.xs,
  },
  detailLabel: {
    ...typography.subheadline,
    color: colors.textSecondary,
  },
  detailValue: {
    ...typography.subheadline,
    fontWeight: "500",
    color: colors.textPrimary,
  },
  detailValueMono: {
    ...typography.caption,
    fontFamily: "Courier",
    fontWeight: "600",
    color: colors.textSecondary,
    maxWidth: 160,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
});
