import { useCallback, useEffect, useState } from "react";
import type { ScanRecord } from "../types";
import { addScanRecord, getLastScan } from "../services/storageService";

interface UseScanHistoryReturn {
  lastScan: ScanRecord | null;
  loading: boolean;
  saveScan: (record: ScanRecord) => Promise<void>;
}

export function useScanHistory(): UseScanHistoryReturn {
  const [lastScan, setLastScan] = useState<ScanRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLastScan()
      .then(setLastScan)
      .finally(() => setLoading(false));
  }, []);

  const saveScan = useCallback(async (record: ScanRecord) => {
    await addScanRecord(record);
    setLastScan(record);
  }, []);

  return { lastScan, loading, saveScan };
}
