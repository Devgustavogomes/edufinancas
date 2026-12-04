import type { DailyPoint } from '../types/analytics';
import { formatCurrency, formatDate } from '../utils/format';

interface TimeChartProps {
  points: DailyPoint[];
}

export function TimeChart({ points }: TimeChartProps) {
  if (points.length === 0) {
    return <p className="text-center text-gray-500 py-4 text-sm">Sem dados suficientes para exibir o gráfico.</p>;
  }

  const width = 760;
  const height = 280;
  const padLeft = 62;
  const padRight = 24;
  const padTop = 28;
  const padBottom = 42;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const maxValue = Math.max(10, ...points.map((p) => Math.max(p.income, p.expense)));
  const step = chartW / points.length;
  const barWidth = Math.min(28, Math.max(12, step * 0.28));
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[480px] h-auto block"
        role="img"
        aria-label="Gráfico de entradas e gastos por data"
      >
        {ticks.map((ratio) => {
          const y = padTop + chartH * (1 - ratio);
          const val = Math.round(maxValue * ratio);
          return (
            <g key={ratio}>
              <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#e5e7eb" strokeWidth="1" />
              <text x={padLeft - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#6b7280">
                R$ {val}
              </text>
            </g>
          );
        })}

        {points.map((point, index) => {
          const centerX = padLeft + step * index + step / 2;
          const incomeH = point.income > 0 ? Math.max(4, (point.income / maxValue) * chartH) : 0;
          const expenseH = point.expense > 0 ? Math.max(4, (point.expense / maxValue) * chartH) : 0;
          const incomeY = padTop + chartH - incomeH;
          const expenseY = padTop + chartH - expenseH;

          return (
            <g key={point.date}>
              <rect
                x={centerX - barWidth - 3}
                y={incomeY}
                width={barWidth}
                height={incomeH}
                rx="3"
                fill="#059669"
              >
                <title>{`${formatDate(point.date)} - Entradas: ${formatCurrency(point.income)}`}</title>
              </rect>
              {point.income > 0 && (
                <text
                  x={centerX - barWidth / 2 - 3}
                  y={incomeY - 5}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#065f46"
                >
                  {point.income.toFixed(0)}
                </text>
              )}

              <rect
                x={centerX + 3}
                y={expenseY}
                width={barWidth}
                height={expenseH}
                rx="3"
                fill="#dc2626"
              >
                <title>{`${formatDate(point.date)} - Gastos: ${formatCurrency(point.expense)}`}</title>
              </rect>
              {point.expense > 0 && (
                <text
                  x={centerX + barWidth / 2 + 3}
                  y={expenseY - 5}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#991b1b"
                >
                  {point.expense.toFixed(2).replace('.', ',')}
                </text>
              )}

              <text x={centerX} y={height - 16} textAnchor="middle" fontSize="11" fill="#4b5563">
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex gap-5 justify-center mt-2 text-xs sm:text-sm text-gray-600">
        <span className="inline-flex items-center gap-1.5">
          <i className="inline-block w-2.5 h-2.5 rounded-xs bg-emerald-600" /> Entradas
        </span>
        <span className="inline-flex items-center gap-1.5">
          <i className="inline-block w-2.5 h-2.5 rounded-xs bg-red-600" /> Gastos
        </span>
      </div>
    </div>
  );
}
