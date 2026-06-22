import { useState, useEffect, useCallback } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from "recharts";

const QURAN_HADITHS = [
  { text: "Indeed, Allah will not change the condition of a people until they change what is in themselves.", source: "Quran 13:11" },
  { text: "The best of deeds are those done consistently, even if they are small.", source: "Sahih Muslim" },
  { text: "Allah loves that when one of you does a deed, he does it with excellence.", source: "Hadith – Al-Bayhaqi" },
  { text: "Take up good deeds only as much as you are able, for the best deeds are those done regularly even if they are few.", source: "Ibn Majah" },
  { text: "Verily, with hardship comes ease.", source: "Quran 94:6" },
  { text: "Be in this world as if you were a stranger or a traveler along a path.", source: "Sahih al-Bukhari" },
  { text: "The strong person is not the one who overcomes people by his strength, but the one who controls himself while in anger.", source: "Sahih al-Bukhari" },
  { text: "Make things easy, do not make them difficult. Give glad tidings, do not make people flee.", source: "Sahih al-Bukhari" },
];

const COLORS = ["#7F77DD", "#1D9E75", "#D85A30", "#378ADD", "#D4537E", "#BA7517", "#639922", "#E24B4A"];

const DEFAULT_HABITS = [
  { id: "1", name: "Quran pages", unit: "pages", color: COLORS[0] },
  { id: "2", name: "Water (glasses)", unit: "glasses", color: COLORS[1] },
  { id: "3", name: "Exercise (mins)", unit: "mins", color: COLORS[2] },
  { id: "4", name: "Books read (pages)", unit: "pages", color: COLORS[3] },
];

function getDateKey(date) {
  return date.toISOString().split("T")[0];
}

function getWeekDates(offset = 0) {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(now.setDate(diff + offset * 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return getDateKey(d);
  });
}

function getMonthDates(offset = 0) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + offset;
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const dates = [];
  for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
    dates.push(getDateKey(new Date(d)));
  }
  return dates;
}

function getYearDates(offset = 0) {
  const year = new Date().getFullYear() + offset;
  const dates = [];
  for (let m = 0; m < 12; m++) {
    const lastDay = new Date(year, m + 1, 0).getDate();
    for (let d = 1; d <= lastDay; d++) {
      dates.push(`${year}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
    }
  }
  return dates;
}

function MotivationBanner() {
  const [quote, setQuote] = useState(null);
  useEffect(() => {
    const idx = new Date().getDate() % QURAN_HADITHS.length;
    setQuote(QURAN_HADITHS[idx]);
  }, []);
  if (!quote) return null;
  return (
    <div style={{
      background: "linear-gradient(135deg, #3C3489 0%, #534AB7 60%, #7F77DD 100%)",
      borderRadius: 16,
      padding: "20px 24px",
      marginBottom: 24,
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "absolute", top: -20, right: -20,
        width: 100, height: 100, borderRadius: "50%",
        background: "rgba(255,255,255,0.06)"
      }} />
      <div style={{
        position: "absolute", bottom: -30, left: 60,
        width: 70, height: 70, borderRadius: "50%",
        background: "rgba(255,255,255,0.04)"
      }} />
      <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 11, fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 8px" }}>
        ✦ Daily Reminder
      </p>
      <p style={{ color: "#fff", fontSize: 16, lineHeight: 1.65, margin: "0 0 10px", fontStyle: "italic" }}>
        "{quote.text}"
      </p>
      <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, margin: 0, fontWeight: 500 }}>
        — {quote.source}
      </p>
    </div>
  );
}

function StatCard({ label, value, sub, color }) {
  return (
    <div style={{
      background: "var(--color-background-secondary, #f8f8f8)",
      borderRadius: 12,
      padding: "14px 18px",
      flex: 1,
      minWidth: 120
    }}>
      <p style={{ color: "var(--color-text-secondary, #888)", fontSize: 12, margin: "0 0 4px", fontWeight: 500 }}>{label}</p>
      <p style={{ color: color || "var(--color-text-primary, #222)", fontSize: 26, fontWeight: 700, margin: "0 0 2px", letterSpacing: -0.5 }}>{value}</p>
      {sub && <p style={{ color: "var(--color-text-tertiary, #aaa)", fontSize: 12, margin: 0 }}>{sub}</p>}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
      zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    }}>
      <div style={{
        background: "var(--color-background-primary, #fff)",
        borderRadius: 16, padding: 24, width: "100%", maxWidth: 420,
        boxShadow: "0 20px 60px rgba(0,0,0,0.25)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--color-text-primary, #222)" }}>{title}</h2>
          <button onClick={onClose} style={{
            background: "none", border: "none", cursor: "pointer",
            color: "var(--color-text-secondary, #888)", fontSize: 20, padding: "0 4px", lineHeight: 1
          }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [habits, setHabits] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ht_habits")) || DEFAULT_HABITS; } catch { return DEFAULT_HABITS; }
  });
  const [logs, setLogs] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ht_logs")) || {}; } catch { return {}; }
  });
  const [activeTab, setActiveTab] = useState("today");
  const [filterMode, setFilterMode] = useState("week");
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [newHabit, setNewHabit] = useState({ name: "", unit: "" });
  const [editHabit, setEditHabit] = useState(null);
  const [todayValues, setTodayValues] = useState({});

  const todayKey = getDateKey(new Date());

  useEffect(() => {
    localStorage.setItem("ht_habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("ht_logs", JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    const todayLog = logs[todayKey] || {};
    const init = {};
    habits.forEach(h => { init[h.id] = todayLog[h.id] ?? ""; });
    setTodayValues(init);
  }, [todayKey, habits, logs]);

  const saveToday = useCallback(() => {
    const updated = { ...logs };
    const entry = {};
    habits.forEach(h => {
      const v = parseFloat(todayValues[h.id]);
      if (!isNaN(v) && v > 0) entry[h.id] = v;
    });
    updated[todayKey] = entry;
    setLogs(updated);
  }, [logs, todayValues, habits, todayKey]);

  const getFilterDates = useCallback(() => {
    if (filterMode === "week") return getWeekDates(0);
    if (filterMode === "month") return getMonthDates(0);
    return getYearDates(0);
  }, [filterMode]);

  const getPrevDates = useCallback(() => {
    return getWeekDates(-1);
  }, []);

  const sumForDates = useCallback((dates) => {
    let total = 0;
    let min = Infinity, max = -Infinity;
    dates.forEach(d => {
      if (!logs[d]) return;
      Object.values(logs[d]).forEach(v => {
        total += v;
        if (v < min) min = v;
        if (v > max) max = v;
      });
    });
    return { total, min: min === Infinity ? 0 : min, max: max === -Infinity ? 0 : max };
  }, [logs]);

  const currentStats = sumForDates(getFilterDates());
  const prevStats = sumForDates(getPrevDates());

  const weekDiff = currentStats.total - prevStats.total;
  const weekPct = prevStats.total === 0 ? null : ((weekDiff / prevStats.total) * 100).toFixed(1);

  const progressSummary = (() => {
    if (filterMode !== "week") return null;
    if (prevStats.total === 0 && currentStats.total === 0) return "No data recorded yet for this or last week.";
    if (prevStats.total === 0) return `Great start! You logged ${currentStats.total} points this week with no previous week to compare.`;
    if (weekDiff > 0) return `📈 You improved by ${weekPct}% this week (${weekDiff > 0 ? "+" : ""}${weekDiff.toFixed(0)} points) compared to last week. Keep it up!`;
    if (weekDiff < 0) return `📉 You're down ${Math.abs(weekPct)}% this week (${weekDiff.toFixed(0)} points) compared to last week. You can do better!`;
    return "➡️ Same performance as last week. Push for improvement!";
  })();

  const chartData = (() => {
    const dates = getFilterDates();
    if (filterMode === "year") {
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return months.map((m, mi) => {
        const mDates = dates.filter(d => parseInt(d.split("-")[1]) === mi + 1);
        const entry = { name: m };
        habits.forEach(h => {
          entry[h.name] = mDates.reduce((s, d) => s + (logs[d]?.[h.id] || 0), 0);
        });
        return entry;
      });
    }
    return dates.map(d => {
      const label = filterMode === "week"
        ? ["Su","Mo","Tu","We","Th","Fr","Sa"][new Date(d).getDay()]
        : d.split("-")[2];
      const entry = { name: label };
      habits.forEach(h => { entry[h.name] = logs[d]?.[h.id] || 0; });
      return entry;
    });
  })();

  const addHabit = () => {
    if (!newHabit.name.trim()) return;
    const id = Date.now().toString();
    const color = COLORS[habits.length % COLORS.length];
    setHabits([...habits, { id, name: newHabit.name.trim(), unit: newHabit.unit.trim() || "units", color }]);
    setNewHabit({ name: "", unit: "" });
    setShowAddHabit(false);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id));
    const updLogs = { ...logs };
    Object.keys(updLogs).forEach(d => { delete updLogs[d][id]; });
    setLogs(updLogs);
  };

  const saveEditHabit = () => {
    setHabits(habits.map(h => h.id === editHabit.id ? { ...h, name: editHabit.name, unit: editHabit.unit } : h));
    setEditHabit(null);
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: 10,
    border: "1.5px solid var(--color-border-tertiary, #ddd)",
    background: "var(--color-background-primary, #fff)",
    color: "var(--color-text-primary, #222)",
    fontSize: 15, outline: "none", boxSizing: "border-box",
    marginBottom: 12
  };

  const btnPrimary = {
    background: "#534AB7", color: "#fff", border: "none",
    borderRadius: 10, padding: "11px 22px", fontSize: 14,
    fontWeight: 600, cursor: "pointer", width: "100%"
  };

  const tabStyle = (active) => ({
    padding: "8px 20px", borderRadius: 20, fontSize: 14, fontWeight: 500,
    cursor: "pointer", border: "none",
    background: active ? "#534AB7" : "transparent",
    color: active ? "#fff" : "var(--color-text-secondary, #888)",
    transition: "all 0.2s"
  });

  const filterStyle = (active) => ({
    padding: "6px 16px", borderRadius: 20, fontSize: 13,
    cursor: "pointer", border: "1.5px solid",
    borderColor: active ? "#534AB7" : "var(--color-border-tertiary, #ddd)",
    background: active ? "#534AB7" : "transparent",
    color: active ? "#fff" : "var(--color-text-secondary, #888)",
    fontWeight: active ? 600 : 400,
    transition: "all 0.2s"
  });

  return (
    <div style={{
      minHeight: "100vh", background: "var(--color-background-tertiary, #f3f4f6)",
      fontFamily: "system-ui, -apple-system, sans-serif"
    }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 0 40px" }}>
        {/* Header */}
        <div style={{ padding: "24px 20px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <p style={{ color: "var(--color-text-tertiary, #aaa)", fontSize: 12, margin: "0 0 2px", letterSpacing: 1, textTransform: "uppercase" }}>
                {new Date().toLocaleDateString("en", { weekday: "long" })}
              </p>
              <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "var(--color-text-primary, #111)", letterSpacing: -0.5 }}>
                Habit Tracker
              </h1>
            </div>
            <button
              onClick={() => setShowAddHabit(true)}
              style={{
                background: "#534AB7", color: "#fff", border: "none",
                borderRadius: 12, padding: "10px 18px", fontSize: 14,
                fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6
              }}
            >
              <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Add Habit
            </button>
          </div>

          <MotivationBanner />

          {/* Tabs */}
          <div style={{
            display: "flex", gap: 4, background: "var(--color-background-secondary, #ebebeb)",
            borderRadius: 24, padding: 4, marginBottom: 24
          }}>
            {[["today","Today"],["dashboard","Dashboard"],["habits","My Habits"]].map(([k,l]) => (
              <button key={k} onClick={() => setActiveTab(k)} style={{ ...tabStyle(activeTab===k), flex: 1 }}>{l}</button>
            ))}
          </div>
        </div>

        <div style={{ padding: "0 20px" }}>

          {/* TODAY TAB */}
          {activeTab === "today" && (
            <div>
              <p style={{ color: "var(--color-text-secondary, #888)", fontSize: 14, marginBottom: 16 }}>
                {new Date().toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })}
              </p>
              {habits.length === 0 && (
                <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--color-text-tertiary, #aaa)" }}>
                  No habits yet. Add one above!
                </div>
              )}
              {habits.map(h => (
                <div key={h.id} style={{
                  background: "var(--color-background-primary, #fff)",
                  borderRadius: 14, padding: "16px 18px", marginBottom: 12,
                  border: "1px solid var(--color-border-tertiary, #eee)",
                  display: "flex", alignItems: "center", gap: 14
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: h.color + "22", display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    <div style={{ width: 14, height: 14, borderRadius: 4, background: h.color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 15, color: "var(--color-text-primary, #222)" }}>{h.name}</p>
                    <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-tertiary, #aaa)" }}>{h.unit}</p>
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    placeholder="0"
                    value={todayValues[h.id] ?? ""}
                    onChange={e => setTodayValues(v => ({ ...v, [h.id]: e.target.value }))}
                    style={{
                      width: 80, padding: "8px 12px", borderRadius: 10, textAlign: "center",
                      border: `2px solid ${h.color}44`,
                      background: h.color + "11",
                      color: "var(--color-text-primary, #222)",
                      fontSize: 16, fontWeight: 700, outline: "none"
                    }}
                  />
                </div>
              ))}
              {habits.length > 0 && (
                <button onClick={saveToday} style={{ ...btnPrimary, marginTop: 8 }}>
                  Save Today's Log ✓
                </button>
              )}
            </div>
          )}

          {/* DASHBOARD TAB */}
          {activeTab === "dashboard" && (
            <div>
              {/* Filter */}
              <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                {[["week","This Week"],["month","This Month"],["year","This Year"]].map(([k,l]) => (
                  <button key={k} onClick={() => setFilterMode(k)} style={filterStyle(filterMode===k)}>{l}</button>
                ))}
              </div>

              {/* Stats Row */}
              <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                <StatCard label="Total Points" value={currentStats.total.toFixed(0)} color="#534AB7" />
                <StatCard label="Min Entry" value={currentStats.min.toFixed(0)} />
                <StatCard label="Max Entry" value={currentStats.max.toFixed(0)} />
              </div>

              {/* Progress Summary */}
              {filterMode === "week" && progressSummary && (
                <div style={{
                  background: weekDiff >= 0 ? "#EAF3DE" : "#FCEBEB",
                  border: `1px solid ${weekDiff >= 0 ? "#97C459" : "#F09595"}`,
                  borderRadius: 12, padding: "14px 18px", marginBottom: 20
                }}>
                  <p style={{
                    margin: 0, fontSize: 14, lineHeight: 1.55,
                    color: weekDiff >= 0 ? "#27500A" : "#791F1F", fontWeight: 500
                  }}>{progressSummary}</p>
                </div>
              )}

              {/* Bar Chart */}
              <div style={{
                background: "var(--color-background-primary, #fff)",
                borderRadius: 14, padding: "20px 16px", marginBottom: 20,
                border: "1px solid var(--color-border-tertiary, #eee)"
              }}>
                <p style={{ margin: "0 0 16px", fontWeight: 700, fontSize: 15, color: "var(--color-text-primary, #222)" }}>
                  Activity — {filterMode === "week" ? "This Week" : filterMode === "month" ? "This Month" : "This Year"}
                </p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData} margin={{ left: -20, right: 0, top: 4, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ borderRadius: 10, fontSize: 13 }} />
                    {habits.map(h => (
                      <Bar key={h.id} dataKey={h.name} stackId="a" fill={h.color} radius={[2,2,0,0]} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Per-Habit Breakdown */}
              <div style={{
                background: "var(--color-background-primary, #fff)",
                borderRadius: 14, padding: "20px 18px",
                border: "1px solid var(--color-border-tertiary, #eee)"
              }}>
                <p style={{ margin: "0 0 14px", fontWeight: 700, fontSize: 15, color: "var(--color-text-primary, #222)" }}>Habit Breakdown</p>
                {habits.map(h => {
                  const total = getFilterDates().reduce((s, d) => s + (logs[d]?.[h.id] || 0), 0);
                  const grand = habits.reduce((s, hh) => s + getFilterDates().reduce((ss, d) => ss + (logs[d]?.[hh.id] || 0), 0), 0);
                  const pct = grand === 0 ? 0 : (total / grand * 100);
                  return (
                    <div key={h.id} style={{ marginBottom: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary, #222)" }}>{h.name}</span>
                        <span style={{ fontSize: 13, color: "var(--color-text-secondary, #888)" }}>{total.toFixed(0)} {h.unit}</span>
                      </div>
                      <div style={{ background: "#f0f0f0", borderRadius: 999, height: 6, overflow: "hidden" }}>
                        <div style={{ background: h.color, width: `${pct}%`, height: "100%", borderRadius: 999, transition: "width 0.4s" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* HABITS TAB */}
          {activeTab === "habits" && (
            <div>
              <p style={{ color: "var(--color-text-secondary, #888)", fontSize: 14, marginBottom: 16 }}>
                Manage your habits — edit names or delete ones you no longer track.
              </p>
              {habits.length === 0 && (
                <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--color-text-tertiary, #aaa)" }}>
                  No habits yet. Add one above!
                </div>
              )}
              {habits.map(h => (
                <div key={h.id} style={{
                  background: "var(--color-background-primary, #fff)",
                  borderRadius: 14, padding: "16px 18px", marginBottom: 12,
                  border: "1px solid var(--color-border-tertiary, #eee)",
                  display: "flex", alignItems: "center", gap: 14
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, background: h.color + "22",
                    flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: h.color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: "0 0 1px", fontWeight: 600, fontSize: 15, color: "var(--color-text-primary, #222)" }}>{h.name}</p>
                    <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-tertiary, #aaa)" }}>Unit: {h.unit}</p>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={() => setEditHabit({ ...h })}
                      style={{
                        background: "#534AB711", border: "none", borderRadius: 8,
                        padding: "7px 14px", cursor: "pointer", color: "#534AB7",
                        fontSize: 13, fontWeight: 600
                      }}
                    >Edit</button>
                    <button
                      onClick={() => deleteHabit(h.id)}
                      style={{
                        background: "#FCEBEB", border: "none", borderRadius: 8,
                        padding: "7px 14px", cursor: "pointer", color: "#A32D2D",
                        fontSize: 13, fontWeight: 600
                      }}
                    >Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Habit Modal */}
      {showAddHabit && (
        <Modal title="Add New Habit" onClose={() => setShowAddHabit(false)}>
          <input
            style={inputStyle}
            placeholder="Habit name (e.g. Quran pages)"
            value={newHabit.name}
            onChange={e => setNewHabit(v => ({ ...v, name: e.target.value }))}
            onKeyDown={e => e.key === "Enter" && addHabit()}
          />
          <input
            style={{ ...inputStyle, marginBottom: 20 }}
            placeholder="Unit (e.g. pages, minutes, glasses)"
            value={newHabit.unit}
            onChange={e => setNewHabit(v => ({ ...v, unit: e.target.value }))}
            onKeyDown={e => e.key === "Enter" && addHabit()}
          />
          <button onClick={addHabit} style={btnPrimary}>Add Habit</button>
        </Modal>
      )}

      {/* Edit Habit Modal */}
      {editHabit && (
        <Modal title="Edit Habit" onClose={() => setEditHabit(null)}>
          <input
            style={inputStyle}
            placeholder="Habit name"
            value={editHabit.name}
            onChange={e => setEditHabit(v => ({ ...v, name: e.target.value }))}
          />
          <input
            style={{ ...inputStyle, marginBottom: 20 }}
            placeholder="Unit"
            value={editHabit.unit}
            onChange={e => setEditHabit(v => ({ ...v, unit: e.target.value }))}
          />
          <button onClick={saveEditHabit} style={btnPrimary}>Save Changes</button>
        </Modal>
      )}
    </div>
  );
}
