import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { colors, spacing, typography } from "../constants/theme";
import { useNfc } from "../hooks/useNfc";
import { useScanHistory } from "../hooks/useScanHistory";
import { EmptyState } from "../components/EmptyState";
import { LastScanCard } from "../components/LastScanCard";
import { ScanButton } from "../components/ScanButton";

export default function HomeScreen() {
  const { isSupported, isScanning, startScan } = useNfc();
  const { lastScan, loading, saveScan } = useScanHistory();

  const handleScan = async () => {
    try {
      const tag = await startScan();
      const tagId = tag.id ?? "Unknown";
      const record = {
        timestamp: new Date().toISOString(),
        tagId,
      };
      await saveScan(record);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const message =
        error instanceof Error ? error.message : "An unknown error occurred";
      if (!message.includes("cancel")) {
        Alert.alert("Scan Failed", message);
      }
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>PeptideCase</Text>
            {isSupported === false && (
              <Text style={styles.unsupported}>
                NFC is not available on this device
              </Text>
            )}
          </View>

          {lastScan ? <LastScanCard scan={lastScan} /> : <EmptyState />}
        </ScrollView>

        <ScanButton
          onPress={handleScan}
          disabled={isSupported === false}
          scanning={isScanning}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: {
    ...typography.largeTitle,
    color: colors.textPrimary,
  },
  unsupported: {
    ...typography.footnote,
    color: colors.error,
    marginTop: spacing.xs,
  },
});
