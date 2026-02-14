import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ScanHistory, ScanRecord } from "../types";

const STORAGE_KEY = "peptidecase_scan_history";
const MAX_RECORDS = 100;

export async function getScanHistory(): Promise<ScanHistory> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { records: [] };
  }
  return JSON.parse(raw) as ScanHistory;
}

export async function addScanRecord(record: ScanRecord): Promise<ScanHistory> {
  const history = await getScanHistory();
  history.records.unshift(record);
  if (history.records.length > MAX_RECORDS) {
    history.records = history.records.slice(0, MAX_RECORDS);
  }
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  return history;
}

export async function getLastScan(): Promise<ScanRecord | null> {
  const history = await getScanHistory();
  return history.records[0] ?? null;
}

export async function clearScanHistory(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
