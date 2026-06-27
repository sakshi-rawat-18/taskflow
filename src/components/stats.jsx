// components/Stats.jsx — NAYA
// Task statistics dikhayega — total, completed, pending
// useMemo use karega — sirf tab calculate karo jab tasks badle

import { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

const Stats = ({ tasks }) => {
  const { colors } = useTheme();

  // useMemo — stats sirf tab recalculate hoga jab tasks badle
  // search type karo ya filter click karo — stats recalculate NAHI hoga
  // kyunki tasks nahi badla — sirf visibleTasks badla
  const stats = useMemo(() => {
    const total     = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending   = tasks.filter(t => !t.completed).length;

    // percentage calculate karo
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { total, completed, pending, percent };
  }, [tasks]); // sirf jab tasks badle tab recalculate karo

  // agar koi task nahi toh stats mat dikhao
  if (stats.total === 0) return null;

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: "10px",
      marginBottom: "20px",
      maxWidth: "500px"
    }}>

      {/* Total */}
      <div style={{
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: "8px",
        padding: "12px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "24px", fontWeight: "bold", color: "#4f46e5" }}>
          {stats.total}
        </div>
        <div style={{ fontSize: "12px", color: colors.secondaryText }}>
          Total
        </div>
      </div>

      {/* Completed */}
      <div style={{
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: "8px",
        padding: "12px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "24px", fontWeight: "bold", color: "#16a34a" }}>
          {stats.completed}
        </div>
        <div style={{ fontSize: "12px", color: colors.secondaryText }}>
          Completed
        </div>
      </div>

      {/* Pending */}
      <div style={{
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: "8px",
        padding: "12px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "24px", fontWeight: "bold", color: "#ea580c" }}>
          {stats.pending}
        </div>
        <div style={{ fontSize: "12px", color: colors.secondaryText }}>
          Pending
        </div>
      </div>

      {/* Progress bar — poori width mein */}
      <div style={{ gridColumn: "1 / -1" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "12px",
          color: colors.secondaryText,
          marginBottom: "4px"
        }}>
          <span>Progress</span>
          <span>{stats.percent}%</span>
        </div>
        {/* progress bar background */}
        <div style={{
          background: colors.border,
          borderRadius: "99px",
          height: "8px",
          width: "100%"
        }}>
          {/* actual progress — width percent ke hisaab se */}
          <div style={{
            background: "#4f46e5",
            borderRadius: "99px",
            height: "8px",
            width: `${stats.percent}%`,
            transition: "width 0.3s ease" // smooth animation
          }} />
        </div>
      </div>

    </div>
  );
};

export default Stats;