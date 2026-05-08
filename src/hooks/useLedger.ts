import { useCallback, useEffect, useState } from 'react';
import { apiGet, apiPost, apiPostMultipart } from '../lib/api';

export type LedgerStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
export type LedgerEntryType = 'CASH' | 'ENVELOPE' | 'VOICE' | 'MANUAL';

export interface LedgerEntry {
  id: string;
  guest_id: string | null;
  wedding_id: string | null;
  amount: number;
  extracted_name: string | null;
  status: LedgerStatus;
  entry_type: LedgerEntryType;
  media_url: string | null;
  created_at: string;
}

export interface UseLedgerReturn {
  data: LedgerEntry[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useLedger(weddingId: string | null | undefined): UseLedgerReturn {
  const [data, setData] = useState<LedgerEntry[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    if (!weddingId) {
      setData([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const list = await apiGet<LedgerEntry[]>(
        `/ledger?wedding_id=${encodeURIComponent(weddingId)}`
      );
      setData(list);
      setError(null);
    } catch (e: any) {
      setError(e instanceof Error ? e : new Error(String(e)));
    } finally {
      setLoading(false);
    }
  }, [weddingId]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
}

export interface ManualGiftInput {
  wedding_id: string;
  amount: number;
  extracted_name: string;
  entry_type?: 'CASH' | 'ENVELOPE';
}

export async function addManualGift(input: ManualGiftInput): Promise<LedgerEntry> {
  return apiPost<LedgerEntry>('/ledger/manual', {
    wedding_id: input.wedding_id,
    amount: input.amount,
    extracted_name: input.extracted_name,
    entry_type: input.entry_type ?? 'CASH',
  });
}

export interface SnapGiftInput {
  wedding_id: string;
  amount: number;
  imageUri: string;
}

export async function addSnapGift(input: SnapGiftInput): Promise<LedgerEntry> {
  const name = `envelope-${Date.now()}.jpg`;
  return apiPostMultipart<LedgerEntry>(
    '/ledger/snap',
    {
      wedding_id: input.wedding_id,
      amount: String(input.amount),
    },
    { uri: input.imageUri, name, type: 'image/jpeg' }
  );
}
