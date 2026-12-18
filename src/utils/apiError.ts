import axios from 'axios'

// The backend sends { error: "..." } on validation failures — show that
// message when there is one, otherwise a generic fallback.
export function apiErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError<{ error?: string }>(err)) {
    return err.response?.data?.error || fallback
  }
  return fallback
}
