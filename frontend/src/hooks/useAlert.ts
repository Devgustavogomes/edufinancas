import { useCallback, useEffect, useRef, useState } from 'react';
import type { AlertMessage, AlertType } from '../types/alert';

export function useAlert(durationMs = 3500) {
  const [alert, setAlert] = useState<AlertMessage | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const notify = useCallback(
    (text: string, type: AlertType = 'sucesso') => {
      clearTimer();
      setAlert({ text, type });
      timerRef.current = window.setTimeout(() => {
        setAlert(null);
        timerRef.current = null;
      }, durationMs);
    },
    [clearTimer, durationMs]
  );

  useEffect(() => clearTimer, [clearTimer]);

  return { alert, notify };
}
