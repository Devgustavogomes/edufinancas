import type { DailyPoint } from '../types/finance';
import { formatCurrency, formatDate } from '../utils/format';

interface TimeChartProps {
  points: DailyPoint[];
}

export function TimeChart({ points }: TimeChartProps) {
  if (points.length === 0) {
    return <p className="vazio">Sem dados suficientes para exibir o gráfico.</p>;
  }

  const width = 760;
  const height = 270;
  const padLeft = 58;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 42;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const maxValue = Math.max(10, ...points.map((p) => Math.max(p.income, p.expense)));
  const step = chartW / points.length;
  const barWidth = Math.min(26, Math.max(10, step * 0.28));
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="chart-wrap">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="chart-svg"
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
          const incomeH = (point.income / maxValue) * chartH;
          const expenseH = (point.expense / maxValue) * chartH;

          return (
            <g key={point.date}>
              <rect
                x={centerX - barWidth - 2}
                y={padTop + chartH - incomeH}
                width={barWidth}
                height={Math.max(0, incomeH)}
                rx="3"
                fill="#059669"
              >
                <title>{`${formatDate(point.date)} - Entradas: ${formatCurrency(point.income)}`}</title>
              </rect>
              <rect
                x={centerX + 2}
                y={padTop + chartH - expenseH}
                width={barWidth}
                height={Math.max(0, expenseH)}
                rx="3"
                fill="#dc2626"
              >
                <title>{`${formatDate(point.date)} - Gastos: ${formatCurrency(point.expense)}`}</title>
              </rect>
              <text x={centerX} y={height - 16} textAnchor="middle" fontSize="11" fill="#4b5563">
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="chart-legenda">
        <span>
          <i className="dot dot-income" /> Entradas
        </span>
        <span>
          <i className="dot dot-expense" /> Gastos
        </span>
      </div>
    </div>
  );
}
