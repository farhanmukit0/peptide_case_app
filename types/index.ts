export interface ScanRecord {
  timestamp: string;
  tagId: string;
}

export interface ScanHistory {
  records: ScanRecord[];
}
