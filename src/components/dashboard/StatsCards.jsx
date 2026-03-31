import React, { useMemo } from "react";
import { Typography } from "@mui/material";
import {
  Description as PostIcon,
  People as UserIcon,
  CurrencyBitcoin as BtcIcon,
  TrendingUp,
} from "@mui/icons-material";

const colorMap = {
  blue: { bg: 'bg-blue-500/10', text: 'text-blue-600 dark:text-blue-400', glow: 'bg-blue-500' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-600 dark:text-purple-400', glow: 'bg-purple-500' },
  orange: { bg: 'bg-orange-500/10', text: 'text-orange-600 dark:text-orange-400', glow: 'bg-orange-500' },
};

const StatsCard = ({ label, value, icon: Icon, color }) => {
  const theme = colorMap[color];
  return (
    <div className="relative overflow-hidden p-6 rounded-3xl border border-theme bg-theme-surface shadow-md group transition-all duration-300">
      {/* Background Decorative Glow */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-5 dark:opacity-10 ${theme.glow} group-hover:opacity-20 transition-opacity`} />
      
      <div className="flex items-center justify-between">
        <div>
          <Typography variant="overline" color="text.secondary" className="font-bold tracking-widest">
            {label}
          </Typography>
          <Typography variant="h3" className="font-bold tracking-tight mt-1">
            {value}
          </Typography>
        </div>
        <div className={`p-4 rounded-2xl ${theme.bg} ${theme.text}`}>
          <Icon fontSize="large" />
        </div>
      </div>
      
      <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-emerald-500">
        <TrendingUp sx={{ fontSize: 16 }} />
        <span>+2.4% FROM LAST WEEK</span>
      </div>
    </div>
  );
};

const StatsCards = ({ posts, btc }) => {
  const stats = useMemo(() => {
    const postCount = posts?.length || 0;
    const uniqueUsers = new Set((posts || []).map((p) => p.userId)).size;
    const btcUsd = btc?.bpi?.USD?.rate_float ?? 0;

    return [
      {
        label: "Total Posts",
        value: postCount,
        icon: PostIcon,
        color: "blue"
      },
      {
        label: "Unique Users",
        value: uniqueUsers,
        icon: UserIcon,
        color: "purple"
      },
      {
        label: "BTC Price (USD)",
        value: `$${btcUsd.toLocaleString(undefined, {
          maximumFractionDigits: 0,
        })}`,
        icon: BtcIcon,
        color: "orange"
      },
    ];
  }, [posts, btc]);

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full">
      {stats.map((s) => (
        <div key={s.label} className="flex-1">
          <StatsCard {...s} />
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
