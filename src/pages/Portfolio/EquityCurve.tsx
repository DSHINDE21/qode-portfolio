import { Box, Text } from "@chakra-ui/react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { appColors } from "../../theme/colors";
import navHistory from "../../data/navHistory.json";
import { useMemo, useState } from "react";
import EquityFilters from "./EquityFilters";

const toTime = (dateStr: string) => new Date(`${dateStr}T00:00:00Z`).getTime();

// Benchmark generator
const generateBenchmark = (data: any[]) => {
  const start = data[0].nav;
  return data.map((p, i) => {
    const factor = 1 + Math.sin(i / 200) * 0.02;
    return (p.nav / start) * 100 * factor * 0.92;
  });
};

const EquityCurve = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [error, setError] = useState<string | null>(null);

  const fullChartData = useMemo(() => {
    if (!navHistory.length) return [];

    // ✅ Always sort OLDEST → LATEST
    const sorted = [...navHistory].sort(
      (a, b) => toTime(a.date) - toTime(b.date)
    );

    const start = sorted[0].nav;
    let peak = 0;

    const benchmark = generateBenchmark(sorted);

    return sorted.map((p, i) => {
      const focused = (p.nav / start) * 100;

      if (focused > peak) peak = focused;

      const dd = ((focused - peak) / peak) * 100;

      return {
        date: p.date, // keep original string for chart
        time: toTime(p.date), // ✅ ADD NUMERIC TIME FOR FILTERING
        focused,
        benchmark: benchmark[i],
        dd,
      };
    });
  }, []);

  const chartData = useMemo(() => {
    setError(null);

    if (!from && !to) return fullChartData;

    const todayTime = new Date().setHours(0, 0, 0, 0);

    const fromTime = from ? toTime(from) : -Infinity;
    const toTimeVal = to ? toTime(to) : Infinity;

    // ❌ From > To
    if (from && to && fromTime > toTimeVal) {
      setError("From date cannot be greater than To date.");
      return [];
    }

    // ❌ Future Dates
    if ((from && fromTime > todayTime) || (to && toTimeVal > todayTime)) {
      setError("Future dates are not allowed.");
      return [];
    }

    return fullChartData.filter(
      (item) => item.time >= fromTime && item.time <= toTimeVal
    );
  }, [from, to, fullChartData]);

  const liveSince = useMemo(() => {
    if (!navHistory.length) return "";
    const oldest = [...navHistory].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    )[0]?.date;

    return oldest || "";
  }, []);

  const handleReset = () => {
    setFrom("");
    setTo("");
  };

  return (
    <Box mt="10">
      <Text
        fontSize="lg"
        fontWeight="700"
        mb="4"
        color={appColors.grey[700].value}
      >
        Equity Curve
      </Text>

      <EquityFilters
        from={from}
        to={to}
        onFromChange={setFrom}
        onToChange={setTo}
        onReset={handleReset}
        error={error}
        liveSince={liveSince}
      />

      <Box width="100%" height="360px">
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <CartesianGrid stroke="#f0f0f0" strokeDasharray="3 3" />

            <XAxis dataKey="date" hide />

            <YAxis
              tick={{ fontSize: 12, fill: "#555" }}
              axisLine={false}
              tickLine={false}
              width={40}
            />

            <Tooltip
              formatter={(v: number) => v?.toFixed(2)}
              labelFormatter={(label: string) => `Date: ${label}`}
              contentStyle={{
                background: "white",
                borderRadius: 6,
                border: "1px solid #eee",
              }}
            />

            <Line
              type="monotone"
              dataKey="focused"
              stroke={appColors.primary[700].value}
              strokeWidth={2}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="benchmark"
              stroke={appColors.blue[700].value}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>

      {/* ==================== DRAWDOWN CHART ==================== */}
      <Box width="100%" height="140px" mt="6">
        <ResponsiveContainer>
          <AreaChart data={chartData}>
            <XAxis dataKey="date" hide />

            <YAxis
              domain={[-40, 0]}
              ticks={[0, -20, -40]}
              tick={{ fontSize: 12, fill: appColors.grey[700].value }}
              axisLine={false}
              tickLine={false}
              width={35}
            />

            <Tooltip
              formatter={(v: number) => `${v?.toFixed(2)}%`}
              labelFormatter={(label: string) => `Date: ${label}`}
              contentStyle={{
                background: "white",
                borderRadius: 6,
                border: "1px solid #eee",
              }}
            />

            <Area
              type="monotone"
              dataKey="dd"
              stroke={appColors.red[500].value}
              fill={appColors.red[100].value}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

export default EquityCurve;
