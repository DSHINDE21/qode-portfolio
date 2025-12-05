import { useMemo } from "react";

interface NavPoint {
  date: string;
  nav: number;
}

export const useTrailingReturns = (navHistory: NavPoint[]) => {
  return useMemo(() => {
    if (!navHistory || navHistory.length === 0) return null;

    const data = [...navHistory].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const navs = data.map((p) => p.nav);

    const last = navs[navs.length - 1];

    const getReturn = (startIndexDiff: number) => {
      const idx = navs.length - 1 - startIndexDiff;
      if (idx < 0) return null;
      const start = navs[idx];
      return ((last - start) / start) * 100;
    };

    const fmt = (v: number | null) => (v === null ? "-" : `${v.toFixed(1)}%`);

    const r1d = getReturn(1);
    const r1w = getReturn(7);
    const r1m = getReturn(30);
    const r3m = getReturn(90);
    const r6m = getReturn(180);
    const r1y = getReturn(365);
    const r3y = getReturn(365 * 3);

    const currentYear = new Date(data[data.length - 1].date).getFullYear();
    const firstOfYear = data.find(
      (d) => new Date(d.date).getFullYear() === currentYear
    );
    const ytd =
      firstOfYear && ((last - firstOfYear.nav) / firstOfYear.nav) * 100;

    const si = ((last - navs[0]) / navs[0]) * 100;

    let peak = navs[0];
    let maxDD = 0;
    let currentDD = 0;

    navs.forEach((value) => {
      if (value > peak) peak = value;
      const dd = ((value - peak) / peak) * 100;
      if (dd < maxDD) maxDD = dd;
      currentDD = dd;
    });

    return {
      name: "Focused",
      ytd: fmt(ytd!),
      d1: fmt(r1d!),
      w1: fmt(r1w!),
      m1: fmt(r1m!),
      m3: fmt(r3m!),
      m6: fmt(r6m!),
      y1: fmt(r1y!),
      y3: fmt(r3y!),
      si: fmt(si),
      dd: fmt(currentDD),
      maxdd: fmt(maxDD),
    };
  }, [navHistory]);
};
