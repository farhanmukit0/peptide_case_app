import { useCallback, useEffect, useRef, useState } from "react";
import type { TagEvent } from "react-native-nfc-manager";
import { cancelScan, cleanup, initNfc, readTag } from "../services/nfcService";

interface UseNfcReturn {
  isSupported: boolean | null;
  isScanning: boolean;
  startScan: () => Promise<TagEvent>;
  stopScan: () => Promise<void>;
}

export function useNfc(): UseNfcReturn {
  const [isSupported, setIsSupported] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    initNfc().then((supported) => {
      if (mountedRef.current) {
        setIsSupported(supported);
      }
    });

    return () => {
      mountedRef.current = false;
      cleanup();
    };
  }, []);

  const startScan = useCallback(async (): Promise<TagEvent> => {
    setIsScanning(true);
    try {
      const tag = await readTag();
      return tag;
    } finally {
      if (mountedRef.current) {
        setIsScanning(false);
      }
      await cancelScan();
    }
  }, []);

  const stopScan = useCallback(async () => {
    await cancelScan();
    if (mountedRef.current) {
      setIsScanning(false);
    }
  }, []);

  return { isSupported, isScanning, startScan, stopScan };
}
