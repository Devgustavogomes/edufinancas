export type AlertType = 'sucesso' | 'erro';

export interface AlertMessage {
  text: string;
  type: AlertType;
}
