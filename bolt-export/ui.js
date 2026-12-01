import './style.css'
import {
  ROOM,
  BOOKING_DATE,
  INITIAL_BOOKINGS,
  MIN_DURATION,
  MAX_DURATION,
  checkAvailability,
  runAllTests,
} from './availability.js'

export const el = (tag, className, text) => {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

export const clock = () => new Date()

export function minutesSinceMidnight(d) {
  return d.getHours() * 60 + d.getMinutes()
}

export function formatDate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

// All dynamic text is inserted with textContent, so user input is never parsed as HTML.
export function renderResult(outcome) {
  const box = el('div', `result ${outcome.status === 'available' ? 'result-ok' : 'result-no'}`)
  box.setAttribute('role', 'status')
  const headline = el('p', 'result-title', outcome.status === 'available' ? 'Available' : 'Unavailable')
  if (outcome.status === 'error') headline.textContent = 'Validation error'
  box.appendChild(headline)
  box.appendChild(el('p', 'result-reason', outcome.reason))
  return box
}

// idPrefix keeps input/label pairs unique when both views exist on the page.
export function buildCheckerCard(idPrefix) {
  const card = el('section', 'card')
  card.setAttribute('aria-labelledby', `${idPrefix}-checker-heading`)
  card.appendChild(el('h2', 'card-title', 'Check room availability'))
  card.appendChild(el('p', 'card-sub', `Fixed bookings on ${BOOKING_DATE}: 09:00–10:00 and 11:00–12:00.`))

  const form = el('form', 'form')
  form.setAttribute('novalidate', '')

  const dateField = el('div', 'field')
  dateField.appendChild(el('label', '', 'Start date')).htmlFor = `${idPrefix}-start-date`
  const dateInput = el('input')
  dateInput.type = 'date'
  dateInput.id = `${idPrefix}-start-date`
  dateInput.min = BOOKING_DATE
  // Default opens on a future slot (day after the booking date) so a live
  // check is meaningful; tests keep their own fixed dates.
  dateInput.value = '2026-12-02'
  dateField.appendChild(dateInput)

  const timeField = el('div', 'field')
  timeField.appendChild(el('label', '', 'Start time')).htmlFor = `${idPrefix}-start-time`
  const timeInput = el('input')
  timeInput.type = 'time'
  timeInput.id = `${idPrefix}-start-time`
  timeInput.value = '12:00'
  timeField.appendChild(timeInput)

  const durField = el('div', 'field')
  durField.appendChild(el('label', '', 'Duration (minutes)')).htmlFor = `${idPrefix}-duration`
  const durInput = el('input')
  durInput.type = 'number'
  durInput.id = `${idPrefix}-duration`
  durInput.min = String(MIN_DURATION)
  durInput.max = String(MAX_DURATION)
  durInput.step = '1'
  durInput.value = '60'
  durField.appendChild(durInput)

  const blockedField = el('div', 'field field-check')
  const blockedLabel = el('label', 'check')
  const blockedInput = el('input')
  blockedInput.type = 'checkbox'
  blockedInput.id = `${idPrefix}-blocked`
  blockedLabel.appendChild(blockedInput)
  blockedLabel.appendChild(document.createTextNode('Room is blocked / unavailable'))
  blockedField.appendChild(blockedLabel)

  const submit = el('button', 'btn', 'Check availability')
  submit.type = 'submit'

  form.append(dateField, timeField, durField, blockedField, submit)

  const out = el('div', 'form-out')

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const now = clock()
    const outcome = checkAvailability({
      date: dateInput.value,
      startTime: timeInput.value,
      durationMinutes: durInput.value === '' ? NaN : Number(durInput.value),
      blockedRoom: blockedInput.checked,
      nowDate: formatDate(now),
      nowMinutes: minutesSinceMidnight(now),
    })
    out.replaceChildren(renderResult(outcome))
  })

  card.appendChild(form)
  card.appendChild(out)
  return card
}

export function buildTestsCard(idPrefix, runLabel = 'Run all tests') {
  const card = el('section', 'card')
  card.setAttribute('aria-labelledby', `${idPrefix}-tests-heading`)
  card.appendChild(el('h2', 'card-title', 'Acceptance tests'))
  card.appendChild(el('p', 'card-sub', 'Nine fixed cases run against the booking data and a fixed test clock.'))

  const runBtn = el('button', 'btn', runLabel)
  runBtn.type = 'button'

  const summary = el('p', 'tests-summary')
  summary.setAttribute('role', 'status')

  const wrap = el('div', 'table-wrap')
  const table = el('table', 'test-table')
  const thead = el('thead')
  const headRow = el('tr')
  ;['Test', 'Expected', 'Actual', 'Result'].forEach((h) => {
    const th = el('th', '', h)
    th.scope = 'col'
    headRow.appendChild(th)
  })
  thead.appendChild(headRow)
  const tbody = el('tbody')
  table.append(thead, tbody)
  wrap.appendChild(table)

  tbody.replaceChildren()
  summary.textContent = 'Tests have not been run yet.'

  runBtn.addEventListener('click', () => {
    const { results, passed, total } = runAllTests()
    tbody.replaceChildren(
      ...results.map((r) => {
        const tr = el('tr', r.pass ? 'pass' : 'fail')
        tr.appendChild(el('td', '', `${r.id} — ${r.title}`))
        tr.appendChild(el('td', '', r.expected))
        tr.appendChild(el('td', '', `${r.actual}${r.detail ? `: ${r.detail}` : ''}`))
        const verdict = el('td', '', r.pass ? 'Pass' : 'Fail')
        tr.appendChild(verdict)
        return tr
      })
    )
    summary.textContent = `${passed} of ${total} tests passed.`
    summary.className = `tests-summary ${passed === total ? 'sum-ok' : 'sum-bad'}`
  })

  card.append(runBtn, summary, wrap)
  return card
}

export function buildDataCard(idPrefix) {
  const card = el('section', 'card')
  card.setAttribute('aria-labelledby', `${idPrefix}-data-heading`)
  card.appendChild(el('h2', 'card-title', 'Baseline booking data'))
  card.appendChild(el('p', 'card-sub', 'Read-only view of the fixed bookings the checker tests against.'))

  const wrap = el('div', 'table-wrap')
  const table = el('table', 'test-table')
  const thead = el('thead')
  const headRow = el('tr')
  ;['Date', 'Start', 'End'].forEach((h) => {
    const th = el('th', '', h)
    th.scope = 'col'
    headRow.appendChild(th)
  })
  thead.appendChild(headRow)
  const tbody = el('tbody')
  INITIAL_BOOKINGS.forEach((b) => {
    const tr = el('tr')
    tr.appendChild(el('td', '', BOOKING_DATE))
    tr.appendChild(el('td', '', b.start))
    tr.appendChild(el('td', '', b.end))
    tbody.appendChild(tr)
  })
  table.append(thead, tbody)
  wrap.appendChild(table)
  card.appendChild(wrap)
  return card
}

export { ROOM }
