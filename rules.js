function stage(item, now = Date.now()) {
  if (item.approved) return 'approved'
  const remaining = item.due - now
  if (remaining < 0) return 'late'
  return remaining <= 7200000 ? 'soon' : 'pending'
}

function totals(alerts, day) {
  const entries = alerts.filter(a => a.day === day)
  return {sent: entries.length, avoided: entries.filter(a => a.avoided).length}
}

if (typeof module !== 'undefined') module.exports = {stage, totals}
