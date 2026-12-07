/**
 * FitLife – Responsive SVG Progress Charts
 */
window.FitLife = window.FitLife || {};

window.FitLife.Charts = (function () {
  function getLast7Days() {
    const Storage = window.FitLife.Storage;
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const key = Storage.todayKey(-i);
      const d = new Date();
      d.setDate(d.getDate() - i);
      const label = d.toLocaleDateString(undefined, { weekday: "short" });
      days.push({ key, label });
    }
    return days;
  }

  function renderWorkoutChart(container, workoutHistory) {
    if (!container) return;
    const days = getLast7Days();
    const counts = days.map((d) => ({
      ...d,
      count: workoutHistory.filter((w) => w.date === d.key).length
    }));
    const maxVal = Math.max(2, ...counts.map((c) => c.count));

    const width = 460;
    const height = 210;
    const padX = 30;
    const padBottom = 34;
    const padTop = 24;
    const chartH = height - padBottom - padTop;
    const slotW = (width - padX * 2) / counts.length;
    const barW = Math.min(34, slotW * 0.54);

    const bars = counts
      .map((item, idx) => {
        const barH = item.count === 0 ? 6 : Math.round((item.count / maxVal) * chartH);
        const x = padX + idx * slotW + (slotW - barW) / 2;
        const y = padTop + chartH - barH;
        const fill = item.count > 0 ? "url(#fitBarGrad)" : "var(--border-strong)";
        return `
          <g>
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="8" fill="${fill}">
              <title>${item.label}: ${item.count} workout(s)</title>
            </rect>
            <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">${item.count}</text>
            <text x="${x + barW / 2}" y="${height - 10}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${item.label}</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="7-day workout activity bar chart" style="width:100%;height:auto;">
        <defs>
          <linearGradient id="fitBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ec6fa4"/>
            <stop offset="100%" stop-color="#8e5ce6"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${padTop + chartH}" x2="${width - padX}" y2="${padTop + chartH}" stroke="var(--border-subtle)" stroke-width="1.5"/>
        ${bars}
      </svg>
    `;
  }

  function renderHabitChart(container, habitsByDate, totalHabitsCount) {
    if (!container) return;
    const days = getLast7Days();
    const habitIds = window.FitLife.Data.HABIT_DEFINITIONS.map((h) => h.id);
    const data = days.map((d) => {
      const entry = habitsByDate[d.key] || {};
      const done = habitIds.filter((id) => Boolean(entry[id])).length;
      const pct = totalHabitsCount ? Math.round((done / totalHabitsCount) * 100) : 0;
      return { ...d, pct, done };
    });

    const width = 460;
    const height = 210;
    const padX = 32;
    const padBottom = 34;
    const padTop = 24;
    const chartH = height - padBottom - padTop;
    const slotW = (width - padX * 2) / data.length;
    const barW = Math.min(34, slotW * 0.54);

    const bars = data
      .map((item, idx) => {
        const barH = item.pct === 0 ? 6 : Math.round((item.pct / 100) * chartH);
        const x = padX + idx * slotW + (slotW - barW) / 2;
        const y = padTop + chartH - barH;
        const fill = item.pct > 0 ? "url(#habitBarGrad)" : "var(--border-strong)";
        return `
          <g>
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="8" fill="${fill}">
              <title>${item.label}: ${item.pct}% (${item.done}/${totalHabitsCount} habits)</title>
            </rect>
            <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">${item.pct}%</text>
            <text x="${x + barW / 2}" y="${height - 10}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${item.label}</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="7-day habit completion percentage chart" style="width:100%;height:auto;">
        <defs>
          <linearGradient id="habitBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5fd3c7"/>
            <stop offset="100%" stop-color="#8e5ce6"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${padTop + chartH}" x2="${width - padX}" y2="${padTop + chartH}" stroke="var(--border-subtle)" stroke-width="1.5"/>
        ${bars}
      </svg>
    `;
  }

  return {
    renderWorkoutChart,
    renderHabitChart
  };
})();
