import {
  ROOM,
  BOOKING_DATE,
  MIN_DURATION,
  MAX_DURATION,
} from './availability.js'
import {
  el,
  buildCheckerCard,
  buildTestsCard,
  buildDataCard,
} from './ui.js'

// Editable-looking configuration card. Values are display text only;
// the actual rules always run in availability.js, so outcomes cannot drift.
function configCard(idPrefix, step, title, rows, footNote) {
  const card = el('section', 'card flow-card')
  card.setAttribute('aria-labelledby', `${idPrefix}-heading`)

  const head = el('div', 'flow-head')
  head.appendChild(el('span', 'flow-step', step))
  const h3 = el('h3', 'card-title', title)
  h3.id = `${idPrefix}-heading`
  head.appendChild(h3)
  card.appendChild(head)

  const list = el('dl', 'flow-rows')
  rows.forEach(([k, v]) => {
    const dt = el('dt', '', k)
    const dd = el('dd', 'flow-value', v)
    dd.setAttribute('contenteditable', 'plaintext-only')
    dd.setAttribute('spellcheck', 'false')
    dd.setAttribute('aria-label', `${k} (editable in a real builder)`)
    list.append(dt, dd)
  })
  card.appendChild(list)

  if (footNote) card.appendChild(el('p', 'flow-note', footNote))
  return card
}

export function buildLowCodeView() {
  const view = el('div', 'view')
  view.id = 'view-lowcode'
  view.setAttribute('role', 'region')
  view.setAttribute('aria-labelledby', 'lowcode-tab')

  const banner = el('div', 'card sim-banner')
  banner.setAttribute('role', 'note')
  banner.appendChild(
    el('p', 'sim-banner-text', 'Simulation only — not built in Appsmith, Budibase, TeleportHQ, or Power Apps; do not treat this as a deployed low-code platform.')
  )
  view.appendChild(banner)

  const intro = el('p', 'meta')
  intro.appendChild(el('strong', '', `${ROOM.name} — low-code simulation. `))
  intro.appendChild(
    document.createTextNode(
      'Same room, same fixed fictional bookings, same inputs, same acceptance tests T1–T9, same fixed test clock and the same decision rules as the code-based view. Both views call one shared rule engine, so identical inputs always yield identical outcomes.'
    )
  )
  view.appendChild(intro)

  const heading = el('h2', 'section-heading', 'Visual workflow')
  view.appendChild(heading)

  const flow = el('div', 'flow-grid')

  flow.appendChild(
    configCard(
      'lc-validation',
      'Step 1',
      'Validation',
      [
        ['Date format', 'YYYY-MM-DD required'],
        ['Time format', 'HH:MM required'],
        ['Duration min', `${MIN_DURATION} minute`],
        ['Duration max', `${MAX_DURATION} minutes`],
        ['Whole numbers only', 'On'],
      ],
      'Runs before any availability decision. Failing any row returns a validation error.'
    )
  )

  flow.appendChild(
    configCard(
      'lc-clock',
      'Step 2',
      'Future-start check (fixed test clock)',
      [
        ['Compare against', 'Current clock (2026-11-24 10:00 in tests)'],
        ['Same-day rule', 'Start time must be after now'],
        ['Earlier date', 'Rejected as in the past'],
      ],
      'T6 injects the fixed clock so the suite is repeatable; the form uses the real clock.'
    )
  )

  flow.appendChild(
    configCard(
      'lc-blocked',
      'Step 3',
      'Blocked-room check',
      [
        ['Toggle', 'Room is blocked / unavailable'],
        ['When on', 'Unavailable — room blocked'],
        ['When off', 'Continue to overlap rule'],
      ],
      'Checked after validation and the future-start check, before the overlap rule.'
    )
  )

  flow.appendChild(
    configCard(
      'lc-overlap',
      'Step 4',
      'Overlap rule — half-open intervals',
      [
        ['Interval', '[start, end) in minutes'],
        ['Clash when', 'start < bookingEnd AND end > bookingStart'],
        ['Touching edges', 'Allowed — 10:00 start is free next to 09:00–10:00'],
      ],
      `Bookings used: ${BOOKING_DATE} 09:00–10:00 and 11:00–12:00 (read-only).`
    )
  )

  flow.appendChild(
    configCard(
      'lc-mapping',
      'Step 5',
      'Result message mapping',
      [
        ['error', 'Validation error + reason'],
        ['unavailable', 'Unavailable + reason'],
        ['available', 'Available + reason'],
      ],
      'The same mapping drives both views, so reasons read identically.'
    )
  )

  view.appendChild(flow)

  const arrowNote = el('p', 'flow-note flow-note-between', 'Steps run top to bottom; the first failure stops the flow and produces the final result.')
  view.appendChild(arrowNote)

  const formHeading = el('h2', 'section-heading', 'Try it')
  view.appendChild(formHeading)
  view.appendChild(buildCheckerCard('lc'))

  const testsHeading = el('h2', 'section-heading', 'Acceptance tests')
  view.appendChild(testsHeading)
  view.appendChild(buildTestsCard('lc', 'Run identical acceptance tests'))

  view.appendChild(buildDataCard('lc'))

  const compare = el('section', 'card')
  compare.setAttribute('aria-labelledby', 'lc-compare-heading')
  compare.appendChild(el('h2', 'card-title', 'What a real low-code builder would need'))
  const list = el('ul', 'notes')
  ;[
    'Builder validation: in Appsmith, Budibase, TeleportHQ or Power Apps the form fields, the half-open overlap expression and the T1–T9 cases would have to be re-created and re-validated inside the builder, and this page cannot prove they would behave the same.',
    'Expression re-entry: the overlap rule and the 1–120 minute bounds would be written as builder expressions or formulas, then tested against the same fixed clock by hand.',
    'Data binding: the booking rows would become real data-source records with their own permissions, not the fixed read-only list used here.',
    'Deployment checks: publishing, access control and environment configuration live in the builder and are out of scope for this simulation.',
  ].forEach((t) => list.appendChild(el('li', '', t)))
  compare.appendChild(list)
  view.appendChild(compare)

  return view
}
