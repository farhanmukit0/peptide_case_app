import { StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, typography } from "../constants/theme";

export function EmptyState() {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <View style={styles.iconOuter}>
          <View style={styles.iconInner}>
            <View style={styles.nfcSymbol}>
              <View style={styles.nfcArc1} />
              <View style={styles.nfcArc2} />
              <View style={styles.nfcDot} />
            </View>
          </View>
        </View>
      </View>

      <Text style={styles.title}>Welcome to PeptideCase</Text>
      <Text style={styles.subtitle}>
        Tap the scan button below to read your case's NFC tag and start tracking
        access history.
      </Text>

      <View style={styles.instructionContainer}>
        <View style={styles.step}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>1</Text>
          </View>
          <Text style={styles.stepText}>
            Hold your phone near your PeptideCase
          </Text>
        </View>
        <View style={styles.step}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>2</Text>
          </View>
          <Text style={styles.stepText}>
            The NFC tag will be read automatically
          </Text>
        </View>
        <View style={styles.step}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>3</Text>
          </View>
          <Text style={styles.stepText}>
            View when your case was last accessed
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: spacing["2xl"],
    paddingTop: spacing["4xl"],
  },
  iconContainer: {
    marginBottom: spacing["3xl"],
  },
  iconOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  iconInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  nfcSymbol: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  nfcArc1: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: colors.primary,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    transform: [{ rotate: "45deg" }],
  },
  nfcArc2: {
    position: "absolute",
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2.5,
    borderColor: colors.primary,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    transform: [{ rotate: "45deg" }],
  },
  nfcDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  title: {
    ...typography.title2,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: spacing.md,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: spacing["4xl"],
    maxWidth: 300,
  },
  instructionContainer: {
    alignSelf: "stretch",
    gap: spacing.lg,
  },
  step: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: radii.full,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumberText: {
    ...typography.footnote,
    fontWeight: "600",
    color: colors.primary,
  },
  stepText: {
    ...typography.callout,
    color: colors.textSecondary,
    flex: 1,
  },
});
