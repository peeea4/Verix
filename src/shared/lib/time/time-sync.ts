import { TIME_SYNC_ENDPOINT } from '../../config/constants';

type TimeSyncResponse = {
  epochMs: number;
};

export async function fetchTimeOffsetMs(): Promise<number> {
  if (!TIME_SYNC_ENDPOINT) {
    return 0;
  }
  try {
    const startedAt = Date.now();
    const response = await fetch(TIME_SYNC_ENDPOINT);
    const endedAt = Date.now();
    const data = (await response.json()) as TimeSyncResponse;
    const latencyHalf = (endedAt - startedAt) / 2;
    const estimatedServerNow = data.epochMs + latencyHalf;
    return Math.round(estimatedServerNow - endedAt);
  } catch {
    return 0;
  }
}
