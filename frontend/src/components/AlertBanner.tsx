import type { AlertMessage } from '../types/alert';

interface AlertBannerProps {
  alert: AlertMessage | null;
}

export function AlertBanner({ alert }: AlertBannerProps) {
  if (!alert) return null;

  return (
    <div
      role="alert"
      className={`px-4 py-3 rounded text-sm ${
        alert.type === 'sucesso'
          ? 'bg-emerald-100 text-emerald-800'
          : 'bg-red-100 text-red-800'
      }`}
    >
      {alert.text}
    </div>
  );
}
