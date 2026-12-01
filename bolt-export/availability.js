// Pure availability logic and acceptance tests. No DOM access here.

export const ROOM = { id: "SE-101", name: "Software Engineering Lab (Room SE-101)" };

export const BOOKING_DATE = "2026-11-25"; // YYYY-MM-DD, all bookings are on this date

// Fixed fictional bookings. Never modified by the checker.
export const INITIAL_BOOKINGS = [
  { id: "B1", start: "09:00", end: "10:00" },
  { id: "B2", start: "11:00", end: "12:00" },
];

export const MIN_DURATION = 1;
export const MAX_DURATION = 120;

// "HH:MM" -> minutes since midnight
function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

// A request is a plain data object so tests can run it against a fixed clock:
// { date, startTime, durationMinutes, blockedRoom, nowMinutes, nowDate }
// Overlap uses half-open intervals [start, end): touching endpoints are OK.
export function checkAvailability(request, bookings = INITIAL_BOOKINGS) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(request.date || ""))) {
    return { status: "error", reason: "Enter a valid start date." };
  }
  if (!/^\d{2}:\d{2}$/.test(String(request.startTime || ""))) {
    return { status: "error", reason: "Enter a valid start time." };
  }

  const duration = Number(request.durationMinutes);
  if (!Number.isInteger(duration)) {
    return {
      status: "error",
      reason: "Duration must be a whole number of minutes.",
    };
  }
  if (duration < MIN_DURATION) {
    return {
      status: "error",
      reason: `Duration must be at least ${MIN_DURATION} minute. You entered ${duration} minutes.`,
    };
  }
  if (duration > MAX_DURATION) {
    return {
      status: "error",
      reason: `Maximum duration is ${MAX_DURATION} minutes. You entered ${duration} minutes.`,
    };
  }

  const start = toMinutes(request.startTime);
  const end = start + duration;

  if (request.date === request.nowDate && start <= request.nowMinutes) {
    return {
      status: "error",
      reason: "Start time must be in the future (relative to the current clock).",
    };
  }
  if (request.date < request.nowDate) {
    return {
      status: "error",
      reason: "Start date is in the past (relative to the current clock).",
    };
  }

  if (request.blockedRoom) {
    return { status: "unavailable", reason: "The room is toggled as blocked/unavailable." };
  }

  if (request.date !== BOOKING_DATE) {
    return { status: "available", reason: "No bookings exist on the selected date." };
  }

  const clash = bookings.find((b) => start < toMinutes(b.end) && end > toMinutes(b.start));
  if (clash) {
    return {
      status: "unavailable",
      reason: `Overlaps an existing booking from ${clash.start} to ${clash.end}.`,
    };
  }

  return { status: "available", reason: "No booking overlaps the requested interval." };
}

// One request per test; T6 runs against a fixed clock of 2026-11-24 10:00.
// Nine cases in the upstream order T1–T7, T9 (valid 120-minute maximum),
// T8 (bookings untouched).
export function buildTestCases() {
  return [
    {
      id: "T1",
      title: "Free slot",
      expected: "Available",
      request: { date: BOOKING_DATE, startTime: "12:00", durationMinutes: 60, blockedRoom: false },
    },
    {
      id: "T2",
      title: "Overlaps a booking",
      expected: "Unavailable",
      request: { date: BOOKING_DATE, startTime: "09:30", durationMinutes: 60, blockedRoom: false },
    },
    {
      id: "T3",
      title: "Blocked-room toggle on",
      expected: "Unavailable",
      request: { date: BOOKING_DATE, startTime: "12:30", durationMinutes: 60, blockedRoom: true },
    },
    {
      id: "T4",
      title: "Duration 0 (below minimum)",
      expected: "Validation error",
      expectedDetail:
        "Duration must be at least 1 minute. You entered 0 minutes.",
      request: { date: BOOKING_DATE, startTime: "12:00", durationMinutes: 0, blockedRoom: false },
    },
    {
      id: "T5",
      title: "Duration 121 (above maximum)",
      expected: "Validation error",
      expectedDetail:
        "Maximum duration is 120 minutes. You entered 121 minutes.",
      request: { date: BOOKING_DATE, startTime: "12:00", durationMinutes: 121, blockedRoom: false },
    },
    {
      id: "T6",
      title: "Past start (fixed clock 2026-11-24 10:00)",
      expected: "Validation error",
      request: {
        date: "2026-11-24",
        startTime: "09:00",
        durationMinutes: 60,
        blockedRoom: false,
        nowDate: "2026-11-24",
        nowMinutes: 10 * 60,
      },
    },
    {
      id: "T7",
      title: "Adjacent to a booking (starts 10:00)",
      expected: "Available",
      request: { date: BOOKING_DATE, startTime: "10:00", durationMinutes: 60, blockedRoom: false },
    },
    {
      id: "T9",
      title: "Maximum valid duration (120 minutes)",
      expected: "Available",
      request: { date: BOOKING_DATE, startTime: "12:00", durationMinutes: 120, blockedRoom: false },
    },
    {
      id: "T8",
      title: "Bookings unchanged after all checks",
      expected: "Pass",
      kind: "immutable",
    },
  ];
}

export function runAllTests() {
  const before = JSON.stringify(INITIAL_BOOKINGS);
  const results = buildTestCases().map((tc) => {
    if (tc.kind === "immutable") {
      const unchanged = JSON.stringify(INITIAL_BOOKINGS) === before;
      return {
        id: tc.id,
        title: tc.title,
        expected: tc.expected,
        actual: unchanged ? "Pass" : "Fail",
        detail: unchanged
          ? "Booking data is identical before and after all checks."
          : "Booking data was modified during the test run.",
        pass: unchanged,
      };
    }
    const outcome = checkAvailability(tc.request);
    const actual =
      outcome.status === "error"
        ? "Validation error"
        : outcome.status === "available"
          ? "Available"
          : "Unavailable";
    const pass =
      actual === tc.expected &&
      (tc.expectedDetail === undefined || outcome.reason === tc.expectedDetail);
    return {
      id: tc.id,
      title: tc.title,
      expected: tc.expected,
      actual,
      detail: outcome.reason,
      pass,
    };
  });
  return { results, passed: results.filter((r) => r.pass).length, total: results.length };
}
