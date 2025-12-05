import { useState, useMemo } from "react";

export const useDateRange = (navHistory) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const earliest = navHistory[0].date;
  const latest = navHistory[navHistory.length - 1].date;

  const filtered = useMemo(() => {
    return navHistory.filter((item) => {
      const d = item.date;
      if (from && d < from) return false;
      if (to && d > to) return false;
      return true;
    });
  }, [from, to, navHistory]);

  const reset = () => {
    setFrom("");
    setTo("");
  };

  return {
    from,
    to,
    setFrom,
    setTo,
    earliest,
    latest,
    filtered,
    reset,
  };
};
