import { useMemo } from "react";

interface NavPoint {
  date: string;
  nav: number;
}

export const useEquityCurve = (navHistory: NavPoint[]) => {
  return useMemo(() => {
    if (!navHistory || navHistory.length === 0) return [];

    const sorted = [...navHistory].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const startNav = sorted[0].nav;

    let peak = startNav;

    const chartData = sorted.map((p) => {
      const indexed = (p.nav / startNav) * 100;

      if (p.nav > peak) peak = p.nav;

      const dd = ((p.nav - peak) / peak) * 100;

      return {
        date: p.date,
        nav: indexed,
        dd: dd,
      };
    });

    return chartData;
  }, [navHistory]);
};
