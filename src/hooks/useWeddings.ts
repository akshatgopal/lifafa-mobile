import { useCallback, useEffect, useState } from 'react';
import { apiGet, apiPost } from '../lib/api';

export interface Wedding {
  id: string;
  event_name: string | null;
  event_date: string | null;
  created_at: string;
}

export interface CreateWeddingInput {
  event_name: string;
  event_date: string | null;
}

export interface UseWeddingsReturn {
  data: Wedding[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useWeddings(): UseWeddingsReturn {
  const [data, setData] = useState<Wedding[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const list = await apiGet<Wedding[]>('/weddings');
      setData(list);
      setError(null);
    } catch (e: any) {
      setError(e instanceof Error ? e : new Error(String(e)));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
}

export async function createWedding(input: CreateWeddingInput): Promise<Wedding> {
  return apiPost<Wedding>('/weddings', input);
}
