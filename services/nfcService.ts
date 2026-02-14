import NfcManager, { NfcTech, type TagEvent } from "react-native-nfc-manager";

export async function initNfc(): Promise<boolean> {
  try {
    const supported = await NfcManager.isSupported();
    if (supported) {
      await NfcManager.start();
    }
    return supported;
  } catch {
    return false;
  }
}

export async function readTag(): Promise<TagEvent> {
  await NfcManager.requestTechnology(NfcTech.Ndef);
  const tag = await NfcManager.getTag();
  if (!tag) {
    throw new Error("No tag found");
  }
  return tag;
}

export async function cancelScan(): Promise<void> {
  try {
    await NfcManager.cancelTechnologyRequest();
  } catch {
    // Ignore cancel errors
  }
}

export async function cleanup(): Promise<void> {
  try {
    await NfcManager.cancelTechnologyRequest();
  } catch {
    // Ignore cleanup errors
  }
}
