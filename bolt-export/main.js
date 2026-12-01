import './style.css'
import { ROOM } from './availability.js'
import {
  el,
  buildCheckerCard,
  buildTestsCard,
  buildDataCard,
} from './ui.js'
import { buildLowCodeView } from './lowcode.js'

const app = document.getElementById('app')

function buildCheckerCardWrapper() {
  return buildCheckerCard('cb')
}

function buildTestsCardWrapper() {
  return buildTestsCard('cb')
}

function buildDataCardWrapper() {
  return buildDataCard('cb')
}

function buildNotesCard() {
  const card = el('section', 'card')
  card.appendChild(el('h2', 'card-title', 'Implementation notes'))
  const notes = el('ul', 'notes')
  ;[
    `Pure functions: all availability logic (${ROOM.name}) lives in availability.js with no DOM access, so the same functions power both the form and the test panel.`,
    'Half-open intervals: a request [start, end) clashes only when start < bookingEnd AND end > bookingStart, so 10:00–11:00 next to the 09:00–10:00 booking is free.',
    'Fixed test clock: the "past start" rule compares against the real current time in the form, but test T6 injects a fixed clock of 2026-11-24 10:00 so the suite is repeatable.',
    'Immutability: the booking array is never mutated; T8 snapshots it before the run and compares it after.',
    'XSS-safe rendering: every dynamic value reaches the page via textContent, never innerHTML, so user input cannot inject markup.',
    'Styling: plain CSS, black and white only, system font stack, no frameworks and no external requests.',
  ].forEach((t) => notes.appendChild(el('li', '', t)))
  card.appendChild(notes)
  return card
}

function buildSecurityCard() {
  const card = el('section', 'card')
  card.appendChild(el('h2', 'card-title', 'Security checklist'))
  const list = el('ul', 'notes checklist')
  const item = (title, body) => {
    const li = el('li')
    li.appendChild(el('strong', '', `${title}: `))
    li.appendChild(document.createTextNode(body))
    return li
  }
  ;[
    item('Input validation', 'Date, time and duration are validated in one place before any decision is made; duration must be a whole number of minutes, at least 1 and at most 120, with exact messages for the 0 and 121 boundary cases.'),
    item('XSS-safe rendering', 'No innerHTML with dynamic data; the DOM is built with createElement and textContent only.'),
    item('Least privilege', 'The page holds no credentials and performs no privileged actions; it only reads its own in-memory booking data.'),
    item('Secrets', 'No API keys, tokens or secrets exist anywhere in this client-only prototype.'),
    item('Dependencies', 'Zero runtime dependencies beyond the browser; no network calls, so no supply-chain or API exposure.'),
    item('Sharing', 'The whole prototype is static files (HTML, CSS, JS) and can be shared or hosted as-is; there is no backend to secure.'),
  ].forEach((li) => list.appendChild(li))
  card.appendChild(list)
  return card
}

function buildHeader() {
  const header = el('header', 'topbar')
  const kicker = el('p', 'kicker', 'Software engineering practice — class prototype')
  const h1 = el('h1', '', 'Smart Campus Room Availability Checker')
  header.append(kicker, h1)

  const meta = el('p', 'meta')
  meta.appendChild(el('strong', '', `${ROOM.name}. `))
  meta.appendChild(
    document.createTextNode(
      'Not a production booking system: bookings are fixed and fictional, nothing is stored and nothing can be reserved.'
    )
  )
  return { header, meta }
}

function buildNav(switchTo) {
  const nav = el('nav', 'topnav')
  nav.setAttribute('aria-label', 'View switch')
  const codeBtn = el('button', 'tab', 'Code-based')
  const lowBtn = el('button', 'tab', 'Low-code simulation')
  ;[
    [codeBtn, 'code-tab', 'code', 'Code-based view'],
    [lowBtn, 'lowcode-tab', 'lowcode', 'Low-code simulation view'],
  ].forEach(([btn, id, target, label]) => {
    btn.type = 'button'
    btn.id = id
    btn.setAttribute('data-view', target)
    btn.setAttribute('aria-controls', `view-${target}`)
    btn.setAttribute('aria-pressed', 'false')
    btn.setAttribute('aria-label', label)
    btn.addEventListener('click', () => switchTo(target))
    nav.appendChild(btn)
  })
  return nav
}

function build() {
  const { header, meta } = buildHeader()
  header.id = 'page-title'

  const codeGrid = el('main', 'grid')
  codeGrid.id = 'view-code'
  codeGrid.setAttribute('role', 'region')
  codeGrid.setAttribute('aria-labelledby', 'code-tab')
  codeGrid.append(
    buildCheckerCardWrapper(),
    buildTestsCardWrapper(),
    buildDataCardWrapper(),
    buildNotesCard(),
    buildSecurityCard()
  )

  const lowView = buildLowCodeView()
  const views = { code: codeGrid, lowcode: lowView }

  const nav = buildNav((target) => {
    Object.entries(views).forEach(([key, node]) => {
      node.hidden = key !== target
    })
    ;[...nav.children].forEach((btn) => {
      const active = btn.getAttribute('data-view') === target
      btn.classList.toggle('tab-active', active)
      btn.setAttribute('aria-pressed', String(active))
    })
  })

  app.append(header, nav, meta, codeGrid, lowView, el('footer', 'footer', 'Class prototype — plain HTML, CSS and JavaScript. No backend, no personal data, no login, no payments.'))
  nav.children[0].click()
}

build()
