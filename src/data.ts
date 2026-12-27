// Each row represents one fictional event. Priorities are teaching examples.
export const types = [
  ["Successful login", "Routine", "Compare the time with normal activity."],
  [
    "Repeated login failures",
    "Medium",
    "Check for a forgotten password or a stale saved credential before escalating.",
  ],
  [
    "Unexpected admin role change",
    "High",
    "Verify the change ticket with the account owner and notify the security team if unapproved.",
  ],
  [
    "Suspicious email reported",
    "Medium",
    "Keep the message unopened and use the approved reporting channel.",
  ],
  [
    "Backup completed",
    "Routine",
    "Verify that a recent restore test succeeded.",
  ],
] as const;
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// Derive chart totals and detail views from the same records.
export const events = [
  [0, 4, 1],
  [0, 0, 3, 4, 0],
  [1, 0, 4, 2],
  [0, 4],
  [1, 3, 0, 0, 2, 4, 1],
  [0, 4, 3],
  [0, 1, 4, 0],
]
  .flatMap((list, i) =>
    list.map((id, j) => {
      const [name, level, tip] = types[id];
      return {
        day: days[i],
        time: days[i] + " " + (10 + j) + ":15",
        name,
        level,
        tip,
        host: "LAB-0" + (1 + (j % 3)),
      };
    }),
  )
  .reverse();
