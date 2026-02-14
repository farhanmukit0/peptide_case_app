import { Pressable, StyleSheet, Text, View } from "react-native";
import * as Haptics from "expo-haptics";
import { colors, radii, shadows, spacing, typography } from "../constants/theme";

interface ScanButtonProps {
  onPress: () => void;
  disabled?: boolean;
  scanning?: boolean;
}

export function ScanButton({ onPress, disabled, scanning }: ScanButtonProps) {
  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={handlePress}
        disabled={disabled || scanning}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          (disabled || scanning) && styles.buttonDisabled,
        ]}
      >
        <View style={styles.content}>
          {scanning ? (
            <View style={styles.scanningIndicator}>
              <View style={styles.scanningDot} />
            </View>
          ) : (
            <View style={styles.nfcIcon}>
              <View style={styles.nfcArc} />
              <View style={styles.nfcDot} />
            </View>
          )}
          <Text
            style={[
              styles.label,
              (disabled || scanning) && styles.labelDisabled,
            ]}
          >
            {scanning ? "Scanning..." : "Scan NFC Tag"}
          </Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing["3xl"],
    paddingTop: spacing.lg,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    paddingVertical: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.md,
  },
  buttonPressed: {
    backgroundColor: colors.primaryDark,
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    backgroundColor: colors.border,
    ...shadows.sm,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  nfcIcon: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  nfcArc: {
    position: "absolute",
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.white,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    transform: [{ rotate: "45deg" }],
  },
  nfcDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.white,
  },
  scanningIndicator: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  scanningDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.white,
    opacity: 0.7,
  },
  label: {
    ...typography.headline,
    color: colors.white,
  },
  labelDisabled: {
    color: colors.textTertiary,
  },
});
