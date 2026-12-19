const test = require('node:test')
const assert = require('node:assert/strict')
const {stage, totals} = require('./rules')

test('warn two hours ahead; flag a missed deadline until approval', () => {
  const item = {due: 7200001}
  assert.equal(stage(item, 0), 'pending')
  assert.equal(stage(item, 1), 'soon')
  assert.equal(stage(item, item.due + 1), 'late')
  assert.equal(stage({...item, approved:true}, 8000000), 'approved')
})

test('count confirmed outcomes on the alert day only', () => {
  const alerts = [{day:'A', avoided:true}, {day:'B', avoided:true}, {day:'A'}]
  assert.deepEqual(totals(alerts,'A'), {sent:2, avoided:1})
})
