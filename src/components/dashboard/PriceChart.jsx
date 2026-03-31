import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const PriceChart = ({ btc }) => {
  const data = useMemo(() => {
    if (!btc?.bpi) return [];
    const usd = btc.bpi.USD;
    const gbp = btc.bpi.GBP;
    const eur = btc.bpi.EUR;

    return [
      { currency: "USD", value: usd.rate_float },
      { currency: "GBP", value: gbp.rate_float },
      { currency: "EUR", value: eur.rate_float },
    ];
  }, [btc]);

  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="currency" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;
