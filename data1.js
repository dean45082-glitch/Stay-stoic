const { useState, useEffect, useMemo } = React;

/* ===================== ICONOS PROPIOS (reemplazo de lucide-react para CDN suelto) ===================== */
function Icon({
  children,
  size = 16,
  color = "currentColor"
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, children);
}
function Flame(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"
  }));
}
function Volume2(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polygon", {
    points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"
  }));
}
function Check(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  }));
}
function X(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
  }));
}
function ChevronRight(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "9 18 15 12 9 6"
  }));
}
function ChevronLeft(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "15 18 9 12 15 6"
  }));
}
function RotateCcw(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "1 4 1 10 7 10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10"
  }));
}
function Award(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "7"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88"
  }));
}
function HomeIcon(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "9 22 9 12 15 12 15 22"
  }));
}
function Sparkles(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"
  }));
}
function Lock(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "11",
    width: "18",
    height: "11",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4"
  }));
}
function Calendar(p) {
  return /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "4",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "16",
    y1: "2",
    x2: "16",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "2",
    x2: "8",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "10",
    x2: "21",
    y2: "10"
  }));
}

/* ===================== PALETA ===================== */
const C = {
  bg: "#1C1B18",
  bgSoft: "#242320",
  marble: "#EDE6D6",
  marbleDim: "#B8AF9C",
  bronze: "#8A6D3B",
  bronzeLight: "#C9A768",
  gold: "#D9B24C",
  verdigris: "#4A5D52",
  terracotta: "#7A2E2E",
  line: "#3A3730"
};
const serif = "Georgia, 'Times New Roman', serif";
const sans = "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif";
const EFFECTIVENESS_THRESHOLD = 0.85;
const INTERVALS = [1, 2, 4, 7, 14, 30];
const TOTAL_DAYS = 150;

// ===================== CURRICULO DE 21 SEMANAS (150 dias) =====================
// Cada semana: vocab (5), structures (3 frases modelo), ancla, pool (8 pares ES/EN)
// bridge: 'be' | 'have' | 'been' | 'modal' | 'mixed' | null

// ===================== CURRICULO DE 21 SEMANAS (150 dias) =====================
// Cada semana: vocab (5), structures (3 frases modelo), ancla, pool (8 pares ES/EN)
// bridge: 'be' | 'have' | 'been' | 'modal' | 'mixed' | null

const WEEKS_A = [
  {
    "id": 1,
    "range": [
      1,
      7
    ],
    "title": "Future continuous",
    "bridge": "be",
    "priority": 3,
    "vocab": [
      [
        "to endure",
        "get through something difficult"
      ],
      [
        "resilience",
        "the ability to recover after hardship"
      ],
      [
        "setback",
        "a problem that slows progress"
      ],
      [
        "to brace yourself for",
        "prepare for something difficult"
      ],
      [
        "to let go",
        "stop holding on"
      ]
    ],
    "structures": [
      "At this time tomorrow, I will be facing the same problem.",
      "She'll be dealing with it her own way.",
      "We won't be worrying about things we can't control."
    ],
    "structBank": [
      [
        "Future continuous · Statement",
        "I'll be facing the same problem."
      ],
      [
        "Future continuous · Statement",
        "I'll be working late tonight."
      ],
      [
        "Future continuous · Statement",
        "I'll be traveling next week."
      ],
      [
        "Future continuous · Statement",
        "Tomorrow I'll be enduring another difficult day."
      ],
      [
        "Future continuous · Statement",
        "She'll be letting go of what she can no longer control."
      ],
      [
        "Future continuous · Statement",
        "We'll be bracing ourselves for another setback."
      ],
      [
        "Future continuous · Statement",
        "He'll be rebuilding his resilience after this setback."
      ],
      [
        "Future continuous · Statement",
        "At this time tomorrow, I'll be enduring the pressure calmly."
      ],
      [
        "Future continuous · Negative form",
        "We won't be holding on to mistakes that are already behind us."
      ],
      [
        "Future continuous · Statement",
        "She'll be bracing herself for a difficult conversation."
      ],
      [
        "Future continuous · Statement",
        "They'll be learning to let go of the outcome."
      ],
      [
        "Future continuous · Statement",
        "I'll be using every setback to strengthen my resilience."
      ],
      [
        "Future continuous · Negative form",
        "Tonight I won't be running away from the problem."
      ],
      [
        "Future continuous · Statement",
        "Soon we'll be enduring uncertainty better."
      ],
      [
        "Future continuous · Statement",
        "He'll be turning that setback into a lesson."
      ],
      [
        "Future continuous · Statement",
        "They'll be bracing themselves for the unexpected."
      ],
      [
        "Future continuous · Statement",
        "I'll be letting go of that frustration before I go to sleep."
      ],
      [
        "Future continuous · Statement",
        "She'll be showing resilience when things get difficult."
      ],
      [
        "Future continuous · Statement",
        "Next week we'll be learning to endure pressure better."
      ],
      [
        "Future continuous · Negative form",
        "He won't be letting one setback define his progress."
      ],
      [
        "Future continuous · Statement",
        "I'll be bracing myself for whatever comes without losing my calm."
      ]
    ],
    "ancla": "I'll be handling it, one step at a time.",
    "pool": [
      [
        "____ working late again tonight.   ·   be / I'll",
        "I'll be working late again tonight."
      ],
      [
        "He ____ thinking about it tomorrow.   ·   be / won't",
        "He won't be thinking about it tomorrow."
      ],
      [
        "This time next week, ____ traveling.   ·   be / I'll",
        "This time next week, I'll be traveling."
      ],
      [
        "____ waiting outside.   ·   be / They'll",
        "They'll be waiting outside."
      ],
      [
        "We ____ arguing over little things.   ·   be / won't",
        "We won't be arguing over little things."
      ],
      [
        "She ____ expecting an apology.   ·   be / won't",
        "She won't be expecting an apology."
      ],
      [
        "____ facing tough decisions soon.   ·   be / We'll",
        "We'll be facing tough decisions soon."
      ],
      [
        "____ be working on Saturday?   ·   you / Will",
        "Will you be working on Saturday?"
      ]
    ]
  },
  {
    "id": 2,
    "range": [
      8,
      14
    ],
    "title": "Present perfect",
    "bridge": "have",
    "priority": 2,
    "vocab": [
      [
        "to accept",
        "recognize what is true"
      ],
      [
        "to overcome",
        "succeed despite an obstacle"
      ],
      [
        "adversity",
        "difficult circumstances"
      ],
      [
        "to reflect on",
        "think carefully about"
      ],
      [
        "to let it slide",
        "choose to overlook a mistake"
      ]
    ],
    "structures": [
      "I have already accepted it.",
      "She has never done that before.",
      "We've been here since morning."
    ],
    "structBank": [
      [
        "Present perfect · Statement",
        "I've accepted the outcome."
      ],
      [
        "Present perfect · Statement",
        "I've overcome that adversity."
      ],
      [
        "Present perfect · Statement",
        "I've reflected on it."
      ],
      [
        "Present perfect · Statement",
        "You've accepted the outcome."
      ],
      [
        "Present perfect · Statement",
        "You've overcome that adversity."
      ],
      [
        "Present perfect · Statement",
        "You've reflected on it."
      ],
      [
        "Present perfect · Statement",
        "He's accepted the outcome."
      ],
      [
        "Present perfect · Statement",
        "He's overcome that adversity."
      ],
      [
        "Present perfect · Statement",
        "He's reflected on it."
      ],
      [
        "Present perfect · Statement",
        "She's accepted the outcome."
      ],
      [
        "Present perfect · Statement",
        "She's overcome that adversity."
      ],
      [
        "Present perfect · Statement",
        "She's reflected on it."
      ],
      [
        "Present perfect · Statement",
        "We've accepted the outcome."
      ],
      [
        "Present perfect · Statement",
        "We've overcome that adversity."
      ],
      [
        "Present perfect · Statement",
        "We've reflected on it."
      ],
      [
        "Present perfect · Statement",
        "They've accepted the outcome."
      ],
      [
        "Present perfect · Statement",
        "They've overcome that adversity."
      ],
      [
        "Present perfect · Statement",
        "They've reflected on it."
      ],
      [
        "Present perfect · Statement",
        "My brother has accepted the outcome."
      ],
      [
        "Present perfect · Statement",
        "My brother has overcome that adversity."
      ],
      [
        "Present perfect · Statement",
        "My brother has reflected on it."
      ]
    ],
    "ancla": "I've already made peace with it.",
    "pool": [
      [
        "____ made peace with it.   ·   already / I've",
        "I've already made peace with it."
      ],
      [
        "____ accepted the outcome.   ·   already / She's",
        "She's already accepted the outcome."
      ],
      [
        "I ____ yet.   ·   finished / haven't",
        "I haven't finished yet."
      ],
      [
        "____ here before.   ·   been / We've",
        "We've been here before."
      ],
      [
        "____ eaten yet?   ·   you / Have",
        "Have you eaten yet?"
      ],
      [
        "____ said that.   ·   never / He's",
        "He's never said that."
      ],
      [
        "____ overcome that.   ·   already / He's",
        "He's already overcome that."
      ],
      [
        "We ____ about that yet.   ·   talked / haven't",
        "We haven't talked about that yet."
      ]
    ]
  },
  {
    "id": 3,
    "range": [
      15,
      21
    ],
    "title": "Past perfect",
    "bridge": "have",
    "priority": 2,
    "vocab": [
      [
        "turning point",
        "a moment that changes the course of events"
      ],
      [
        "to come to terms with",
        "gradually accept a difficult fact"
      ],
      [
        "to dwell on",
        "keep thinking about something"
      ],
      [
        "in hindsight",
        "with the benefit of later knowledge"
      ],
      [
        "looking back",
        "thinking about the past"
      ]
    ],
    "structures": [
      "I had already left when she called.",
      "He'd finished before I arrived.",
      "We hadn't expected that."
    ],
    "structBank": [
      [
        "Past perfect · Statement",
        "I'd decided before they talked."
      ],
      [
        "Past perfect · Statement",
        "I'd left when they arrived."
      ],
      [
        "Past perfect · Statement",
        "I'd crossed that line before."
      ],
      [
        "Past perfect · Statement",
        "You'd decided before they talked."
      ],
      [
        "Past perfect · Statement",
        "You'd left when they arrived."
      ],
      [
        "Past perfect · Statement",
        "You'd crossed that line before."
      ],
      [
        "Past perfect · Statement",
        "He'd decided before they talked."
      ],
      [
        "Past perfect · Statement",
        "He'd left when they arrived."
      ],
      [
        "Past perfect · Statement",
        "He'd crossed that line before."
      ],
      [
        "Past perfect · Statement",
        "She'd decided before they talked."
      ],
      [
        "Past perfect · Statement",
        "She'd left when they arrived."
      ],
      [
        "Past perfect · Statement",
        "She'd crossed that line before."
      ],
      [
        "Past perfect · Statement",
        "We'd decided before they talked."
      ],
      [
        "Past perfect · Statement",
        "We'd left when they arrived."
      ],
      [
        "Past perfect · Statement",
        "We'd crossed that line before."
      ],
      [
        "Past perfect · Statement",
        "They'd decided before they talked."
      ],
      [
        "Past perfect · Statement",
        "They'd left when they arrived."
      ],
      [
        "Past perfect · Statement",
        "They'd crossed that line before."
      ],
      [
        "Past perfect · Statement",
        "My brother had decided before they talked."
      ],
      [
        "Past perfect · Statement",
        "My brother had left when they arrived."
      ],
      [
        "Past perfect · Statement",
        "My brother had crossed that line before."
      ]
    ],
    "ancla": "By the time I understood, it had already changed.",
    "pool": [
      [
        "I ____ finished when they arrived.   ·   already / had",
        "I had already finished when they arrived."
      ],
      [
        "____ left.   ·   already / She'd",
        "She'd already left."
      ],
      [
        "We ____ anything like it.   ·   seen / hadn't",
        "We hadn't seen anything like it."
      ],
      [
        "____ that line before.   ·   crossed / He'd",
        "He'd crossed that line before."
      ],
      [
        "By then, ____ decided.   ·   already / we'd",
        "By then, we'd already decided."
      ],
      [
        "____ been there before?   ·   you / Had",
        "Had you been there before?"
      ],
      [
        "____ decided before we talked.   ·   already / We'd",
        "We'd already decided before we talked."
      ],
      [
        "He ____ anything until that moment.   ·   said / hadn't",
        "He hadn't said anything until that moment."
      ]
    ]
  },
  {
    "id": 4,
    "range": [
      22,
      28
    ],
    "title": "Future perfect",
    "bridge": "have",
    "priority": 3,
    "vocab": [
      [
        "milestone",
        "an important stage in a journey"
      ],
      [
        "to picture something",
        "imagine something clearly"
      ],
      [
        "to settle down",
        "become calm or establish a stable life"
      ],
      [
        "dichotomy of control",
        "the distinction between what you control and what you don’t"
      ],
      [
        "decade",
        "ten years"
      ]
    ],
    "structures": [
      "By the end of the day, I will have accepted what I couldn't control.",
      "She'll have moved on by then.",
      "We'll have worked this out before Friday."
    ],
    "structBank": [
      [
        "Future perfect · Negative form",
        "I'll have accepted what couldn't be controlled."
      ],
      [
        "Future perfect · Statement",
        "I'll have moved on from this."
      ],
      [
        "Future perfect · Statement",
        "I'll have overcome that adversity."
      ],
      [
        "Future perfect · Negative form",
        "You'll have accepted what couldn't be controlled."
      ],
      [
        "Future perfect · Statement",
        "You'll have moved on from this."
      ],
      [
        "Future perfect · Statement",
        "You'll have overcome that adversity."
      ],
      [
        "Future perfect · Negative form",
        "He'll have accepted what couldn't be controlled."
      ],
      [
        "Future perfect · Statement",
        "He'll have moved on from this."
      ],
      [
        "Future perfect · Statement",
        "He'll have overcome that adversity."
      ],
      [
        "Future perfect · Negative form",
        "She'll have accepted what couldn't be controlled."
      ],
      [
        "Future perfect · Statement",
        "She'll have moved on from this."
      ],
      [
        "Future perfect · Statement",
        "She'll have overcome that adversity."
      ],
      [
        "Future perfect · Negative form",
        "We'll have accepted what couldn't be controlled."
      ],
      [
        "Future perfect · Statement",
        "We'll have moved on from this."
      ],
      [
        "Future perfect · Statement",
        "We'll have overcome that adversity."
      ],
      [
        "Future perfect · Negative form",
        "They'll have accepted what couldn't be controlled."
      ],
      [
        "Future perfect · Statement",
        "They'll have moved on from this."
      ],
      [
        "Future perfect · Statement",
        "They'll have overcome that adversity."
      ],
      [
        "Future perfect · Negative form",
        "My brother will have accepted what couldn't be controlled."
      ],
      [
        "Future perfect · Statement",
        "My brother will have moved on from this."
      ],
      [
        "Future perfect · Statement",
        "My brother will have overcome that adversity."
      ]
    ],
    "ancla": "By then, I will have accepted what I couldn't control.",
    "pool": [
      [
        "By the end of the day, I ____ what I couldn't control.   ·   accepted / have / will",
        "By the end of the day, I will have accepted what I couldn't control."
      ],
      [
        "____ moved on by then.   ·   have / She'll",
        "She'll have moved on by then."
      ],
      [
        "By next week, ____ shaken it off.   ·   have / I'll",
        "By next week, I'll have shaken it off."
      ],
      [
        "____ worked this out before Friday.   ·   have / We'll",
        "We'll have worked this out before Friday."
      ],
      [
        "____ overcome that adversity.   ·   have / He'll",
        "He'll have overcome that adversity."
      ],
      [
        "By the time you arrive, ____ reflected on it.   ·   have / I'll",
        "By the time you arrive, I'll have reflected on it."
      ],
      [
        "By next month, I ____ accepted the outcome.   ·   have / will",
        "By next month, I will have accepted the outcome."
      ],
      [
        "By the time ____ will have built the life I always pictured.   ·   I / old, / I'm",
        "By the time I'm old, I will have built the life I always pictured."
      ]
    ]
  },
  {
    "id": 5,
    "range": [
      29,
      35
    ],
    "title": "Present perfect continuous",
    "bridge": "been",
    "priority": 2,
    "vocab": [
      [
        "consistency",
        "steady, repeated effort"
      ],
      [
        "to cultivate a habit",
        "develop a routine deliberately"
      ],
      [
        "self-mastery",
        "control over your actions and impulses"
      ],
      [
        "journey",
        "a process of change over time"
      ],
      [
        "to struggle with",
        "find something hard to handle"
      ]
    ],
    "structures": [
      "I've been working on this for weeks.",
      "She's been trying her best.",
      "We've been improving little by little."
    ],
    "structBank": [
      [
        "Present perfect continuous · Statement",
        "I've been thinking about it all day."
      ],
      [
        "Present perfect continuous · Statement",
        "I've been working on this for hours."
      ],
      [
        "Present perfect continuous · Statement",
        "I've been avoiding the topic."
      ],
      [
        "Present perfect continuous · Statement",
        "You've been thinking about it all day."
      ],
      [
        "Present perfect continuous · Statement",
        "You've been working on this for hours."
      ],
      [
        "Present perfect continuous · Statement",
        "You've been avoiding the topic."
      ],
      [
        "Present perfect continuous · Statement",
        "He's been thinking about it all day."
      ],
      [
        "Present perfect continuous · Statement",
        "He's been working on this for hours."
      ],
      [
        "Present perfect continuous · Statement",
        "He's been avoiding the topic."
      ],
      [
        "Present perfect continuous · Statement",
        "She's been thinking about it all day."
      ],
      [
        "Present perfect continuous · Statement",
        "She's been working on this for hours."
      ],
      [
        "Present perfect continuous · Statement",
        "She's been avoiding the topic."
      ],
      [
        "Present perfect continuous · Statement",
        "We've been thinking about it all day."
      ],
      [
        "Present perfect continuous · Statement",
        "We've been working on this for hours."
      ],
      [
        "Present perfect continuous · Statement",
        "We've been avoiding the topic."
      ],
      [
        "Present perfect continuous · Statement",
        "They've been thinking about it all day."
      ],
      [
        "Present perfect continuous · Statement",
        "They've been working on this for hours."
      ],
      [
        "Present perfect continuous · Statement",
        "They've been avoiding the topic."
      ],
      [
        "Present perfect continuous · Statement",
        "My brother has been thinking about it all day."
      ],
      [
        "Present perfect continuous · Statement",
        "My brother has been working on this for hours."
      ],
      [
        "Present perfect continuous · Statement",
        "My brother has been avoiding the topic."
      ]
    ],
    "ancla": "I've been building this, little by little.",
    "pool": [
      [
        "____ thinking about it all day.   ·   been / I've",
        "I've been thinking about it all day."
      ],
      [
        "____ waiting patiently.   ·   been / She's",
        "She's been waiting patiently."
      ],
      [
        "____ working on this for hours.   ·   been / We've",
        "We've been working on this for hours."
      ],
      [
        "I ____ sleeping well.   ·   been / haven't",
        "I haven't been sleeping well."
      ],
      [
        "____ been practicing?   ·   you / Have",
        "Have you been practicing?"
      ],
      [
        "____ avoiding the topic.   ·   been / He's",
        "He's been avoiding the topic."
      ],
      [
        "____ improving every day.   ·   been / He's",
        "He's been improving every day."
      ],
      [
        "I ____ resting enough.   ·   been / haven't",
        "I haven't been resting enough."
      ]
    ]
  },
  {
    "id": 6,
    "range": [
      36,
      42
    ],
    "title": "Past perfect continuous",
    "bridge": "been",
    "priority": 3,
    "vocab": [
      [
        "burnout",
        "exhaustion after prolonged stress"
      ],
      [
        "to spiral out of control",
        "get worse faster than you can manage"
      ],
      [
        "to hold it together",
        "stay calm under pressure"
      ],
      [
        "rough patch",
        "a difficult period"
      ],
      [
        "to beat yourself up",
        "blame yourself too harshly"
      ]
    ],
    "structures": [
      "I had been struggling with anger before I discovered Stoicism.",
      "She'd been holding it together.",
      "We'd been going through a rough patch."
    ],
    "structBank": [
      [
        "Past perfect continuous · Statement",
        "I'd been struggling with anger for months."
      ],
      [
        "Past perfect continuous · Statement",
        "I'd been carrying that weight alone."
      ],
      [
        "Past perfect continuous · Statement",
        "I'd been avoiding the problem."
      ],
      [
        "Past perfect continuous · Statement",
        "You'd been struggling with anger for months."
      ],
      [
        "Past perfect continuous · Statement",
        "You'd been carrying that weight alone."
      ],
      [
        "Past perfect continuous · Statement",
        "You'd been avoiding the problem."
      ],
      [
        "Past perfect continuous · Statement",
        "He'd been struggling with anger for months."
      ],
      [
        "Past perfect continuous · Statement",
        "He'd been carrying that weight alone."
      ],
      [
        "Past perfect continuous · Statement",
        "He'd been avoiding the problem."
      ],
      [
        "Past perfect continuous · Statement",
        "She'd been struggling with anger for months."
      ],
      [
        "Past perfect continuous · Statement",
        "She'd been carrying that weight alone."
      ],
      [
        "Past perfect continuous · Statement",
        "She'd been avoiding the problem."
      ],
      [
        "Past perfect continuous · Statement",
        "We'd been struggling with anger for months."
      ],
      [
        "Past perfect continuous · Statement",
        "We'd been carrying that weight alone."
      ],
      [
        "Past perfect continuous · Statement",
        "We'd been avoiding the problem."
      ],
      [
        "Past perfect continuous · Statement",
        "They'd been struggling with anger for months."
      ],
      [
        "Past perfect continuous · Statement",
        "They'd been carrying that weight alone."
      ],
      [
        "Past perfect continuous · Statement",
        "They'd been avoiding the problem."
      ],
      [
        "Past perfect continuous · Statement",
        "My brother had been struggling with anger for months."
      ],
      [
        "Past perfect continuous · Statement",
        "My brother had been carrying that weight alone."
      ],
      [
        "Past perfect continuous · Statement",
        "My brother had been avoiding the problem."
      ]
    ],
    "ancla": "I'd been losing my cool for weeks — not anymore.",
    "pool": [
      [
        "I ____ struggling with anger for months.   ·   been / had",
        "I had been struggling with anger for months."
      ],
      [
        "____ beating himself up over it.   ·   been / He'd",
        "He'd been beating himself up over it."
      ],
      [
        "____ going through a rough patch.   ·   been / We'd",
        "We'd been going through a rough patch."
      ],
      [
        "____ holding it together.   ·   been / She'd",
        "She'd been holding it together."
      ],
      [
        "____ avoiding the problem.   ·   been / I'd",
        "I'd been avoiding the problem."
      ],
      [
        "____ going back and forth in my head for hours.   ·   been / I'd",
        "I'd been going back and forth in my head for hours."
      ],
      [
        "____ spiraling out of control for weeks.   ·   been / They'd",
        "They'd been spiraling out of control for weeks."
      ],
      [
        "____ carrying that weight alone.   ·   been / He'd",
        "He'd been carrying that weight alone."
      ]
    ]
  },
  {
    "id": 7,
    "range": [
      43,
      49
    ],
    "title": "Future perfect continuous",
    "bridge": "been",
    "priority": 3,
    "vocab": [
      [
        "to grind away",
        "keep working despite the effort"
      ],
      [
        "non-stop",
        "without a break"
      ],
      [
        "to chase consistency",
        "aim for steady effort"
      ],
      [
        "to build something",
        "create something over time"
      ],
      [
        "decade",
        "ten years"
      ]
    ],
    "structures": [
      "By the time I turn 40, I will have been practicing this for a decade.",
      "We'll have been putting up with a lot by then.",
      "By June, she'll have been working on it non-stop."
    ],
    "structBank": [
      [
        "Future perfect continuous · Statement",
        "I'll have been practicing this for a decade."
      ],
      [
        "Future perfect continuous · Statement",
        "I'll have been building this for years."
      ],
      [
        "Future perfect continuous · Statement",
        "I'll have been chasing consistency all year."
      ],
      [
        "Future perfect continuous · Statement",
        "You'll have been practicing this for a decade."
      ],
      [
        "Future perfect continuous · Statement",
        "You'll have been building this for years."
      ],
      [
        "Future perfect continuous · Statement",
        "You'll have been chasing consistency all year."
      ],
      [
        "Future perfect continuous · Statement",
        "He'll have been practicing this for a decade."
      ],
      [
        "Future perfect continuous · Statement",
        "He'll have been building this for years."
      ],
      [
        "Future perfect continuous · Statement",
        "He'll have been chasing consistency all year."
      ],
      [
        "Future perfect continuous · Statement",
        "She'll have been practicing this for a decade."
      ],
      [
        "Future perfect continuous · Statement",
        "She'll have been building this for years."
      ],
      [
        "Future perfect continuous · Statement",
        "She'll have been chasing consistency all year."
      ],
      [
        "Future perfect continuous · Statement",
        "We'll have been practicing this for a decade."
      ],
      [
        "Future perfect continuous · Statement",
        "We'll have been building this for years."
      ],
      [
        "Future perfect continuous · Statement",
        "We'll have been chasing consistency all year."
      ],
      [
        "Future perfect continuous · Statement",
        "They'll have been practicing this for a decade."
      ],
      [
        "Future perfect continuous · Statement",
        "They'll have been building this for years."
      ],
      [
        "Future perfect continuous · Statement",
        "They'll have been chasing consistency all year."
      ],
      [
        "Future perfect continuous · Statement",
        "My brother will have been practicing this for a decade."
      ],
      [
        "Future perfect continuous · Statement",
        "My brother will have been building this for years."
      ],
      [
        "Future perfect continuous · Statement",
        "My brother will have been chasing consistency all year."
      ]
    ],
    "ancla": "By then, I'll have been building this for years.",
    "pool": [
      [
        "By the time I turn 40, I ____ practicing this for a decade.   ·   been / have / will",
        "By the time I turn 40, I will have been practicing this for a decade."
      ],
      [
        "____ putting up with a lot by then.   ·   been / have / We'll",
        "We'll have been putting up with a lot by then."
      ],
      [
        "By June, ____ working on it non-stop.   ·   been / have / she'll",
        "By June, she'll have been working on it non-stop."
      ],
      [
        "____ grinding away at this for years.   ·   been / have / I'll",
        "I'll have been grinding away at this for years."
      ],
      [
        "____ cultivating that habit for months.   ·   been / have / He'll",
        "He'll have been cultivating that habit for months."
      ],
      [
        "By then, ____ building this together.   ·   been / have / we'll",
        "By then, we'll have been building this together."
      ],
      [
        "____ on that journey for a long time.   ·   been / have / I'll",
        "I'll have been on that journey for a long time."
      ],
      [
        "____ chasing consistency all year.   ·   been / have / She'll",
        "She'll have been chasing consistency all year."
      ]
    ]
  },
  {
    "id": 8,
    "range": [
      50,
      56
    ],
    "title": "Modal: can't have / could've",
    "bridge": "modal",
    "priority": 3,
    "vocab": [
      [
        "outcome",
        "the result of an action"
      ],
      [
        "reaction",
        "a response to an event"
      ],
      [
        "self-control",
        "the ability to manage impulses"
      ],
      [
        "to withstand",
        "resist pressure or damage"
      ],
      [
        "to snap at",
        "speak sharply to someone"
      ]
    ],
    "structures": [
      "That can't have been easy.",
      "I could've lost it right there.",
      "She could've handled that better."
    ],
    "structBank": [
      [
        "Modal: can't have / could've · Negative form",
        "I can't have meant that seriously."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "I can't have known the whole truth."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "I can't have done it on purpose."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "You can't have meant that seriously."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "You can't have known the whole truth."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "You can't have done it on purpose."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "He can't have meant that seriously."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "He can't have known the whole truth."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "He can't have done it on purpose."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "She can't have meant that seriously."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "She can't have known the whole truth."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "She can't have done it on purpose."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "We can't have meant that seriously."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "We can't have known the whole truth."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "We can't have done it on purpose."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "They can't have meant that seriously."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "They can't have known the whole truth."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "They can't have done it on purpose."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "My brother can't have meant that seriously."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "My brother can't have known the whole truth."
      ],
      [
        "Modal: can't have / could've · Negative form",
        "My brother can't have done it on purpose."
      ]
    ],
    "ancla": "I could've reacted badly — I chose not to.",
    "pool": [
      [
        "That ____ easy.   ·   been / have / can't",
        "That can't have been easy."
      ],
      [
        "He ____ meant it.   ·   have / can't",
        "He can't have meant it."
      ],
      [
        "I ____ it right there.   ·   lost / could've",
        "I could've lost it right there."
      ],
      [
        "She ____ that better.   ·   handled / could've",
        "She could've handled that better."
      ],
      [
        "It ____ that bad.   ·   been / have / can't",
        "It can't have been that bad."
      ],
      [
        "We ____ that argument.   ·   avoided / could've",
        "We could've avoided that argument."
      ],
      [
        "He ____ meant that seriously.   ·   have / can't",
        "He can't have meant that seriously."
      ],
      [
        "I ____ worse.   ·   reacted / could've",
        "I could've reacted worse."
      ]
    ]
  },
  {
    "id": 9,
    "range": [
      57,
      63
    ],
    "title": "Modal: may have / might've",
    "bridge": "modal",
    "priority": 2,
    "vocab": [
      [
        "uncertainty",
        "not knowing what will happen"
      ],
      [
        "deduction",
        "a conclusion reached from evidence"
      ],
      [
        "possibility",
        "something that could happen"
      ],
      [
        "to overreact",
        "respond too strongly"
      ],
      [
        "misunderstanding",
        "a mistaken interpretation"
      ]
    ],
    "structures": [
      "She may have known.",
      "He might've overreacted.",
      "She might not have understood it."
    ],
    "structBank": [
      [
        "Modal: may have / might've · Negative form",
        "I might not have understood the situation."
      ],
      [
        "Modal: may have / might've · Negative form",
        "I might not have seen the message."
      ],
      [
        "Modal: may have / might've · Negative form",
        "I might not have realized the mistake."
      ],
      [
        "Modal: may have / might've · Negative form",
        "You might not have understood the situation."
      ],
      [
        "Modal: may have / might've · Negative form",
        "You might not have seen the message."
      ],
      [
        "Modal: may have / might've · Negative form",
        "You might not have realized the mistake."
      ],
      [
        "Modal: may have / might've · Negative form",
        "He might not have understood the situation."
      ],
      [
        "Modal: may have / might've · Negative form",
        "He might not have seen the message."
      ],
      [
        "Modal: may have / might've · Negative form",
        "He might not have realized the mistake."
      ],
      [
        "Modal: may have / might've · Negative form",
        "She might not have understood the situation."
      ],
      [
        "Modal: may have / might've · Negative form",
        "She might not have seen the message."
      ],
      [
        "Modal: may have / might've · Negative form",
        "She might not have realized the mistake."
      ],
      [
        "Modal: may have / might've · Negative form",
        "We might not have understood the situation."
      ],
      [
        "Modal: may have / might've · Negative form",
        "We might not have seen the message."
      ],
      [
        "Modal: may have / might've · Negative form",
        "We might not have realized the mistake."
      ],
      [
        "Modal: may have / might've · Negative form",
        "They might not have understood the situation."
      ],
      [
        "Modal: may have / might've · Negative form",
        "They might not have seen the message."
      ],
      [
        "Modal: may have / might've · Negative form",
        "They might not have realized the mistake."
      ],
      [
        "Modal: may have / might've · Negative form",
        "My brother might not have understood the situation."
      ],
      [
        "Modal: may have / might've · Negative form",
        "My brother might not have seen the message."
      ],
      [
        "Modal: may have / might've · Negative form",
        "My brother might not have realized the mistake."
      ]
    ],
    "ancla": "It might not be easy, but I must accept it.",
    "pool": [
      [
        "She ____ known.   ·   have / may",
        "She may have known."
      ],
      [
        "It ____ a misunderstanding.   ·   been / have / may",
        "It may have been a misunderstanding."
      ],
      [
        "He ____ overreacted.   ·   might've",
        "He might've overreacted."
      ],
      [
        "She ____ have understood it.   ·   not / might",
        "She might not have understood it."
      ],
      [
        "It ____ a mistake.   ·   been / have / may",
        "It may have been a mistake."
      ],
      [
        "They ____ have seen the message.   ·   not / might",
        "They might not have seen the message."
      ],
      [
        "She ____ changed her mind.   ·   have / may",
        "She may have changed her mind."
      ],
      [
        "It ____ worse, honestly.   ·   been / have / might",
        "It might have been worse, honestly."
      ]
    ]
  },
  {
    "id": 10,
    "range": [
      64,
      70
    ],
    "title": "Modal: will have been",
    "bridge": "modal",
    "priority": 3,
    "vocab": [
      [
        "milestone",
        "an important stage in a journey"
      ],
      [
        "decade",
        "ten years"
      ],
      [
        "non-stop",
        "without a break"
      ],
      [
        "journey",
        "a process of change over time"
      ],
      [
        "to anchor",
        "give something stability"
      ]
    ],
    "structures": [
      "I'll have been at this for years by then.",
      "They'll have been waiting a long time.",
      "She'll have been chasing consistency all year."
    ],
    "structBank": [
      [
        "Modal: will have been · Statement",
        "I'll have been waiting a long time."
      ],
      [
        "Modal: will have been · Statement",
        "I'll have been saving up for months."
      ],
      [
        "Modal: will have been · Statement",
        "I'll have been learning for a long time."
      ],
      [
        "Modal: will have been · Statement",
        "You'll have been waiting a long time."
      ],
      [
        "Modal: will have been · Statement",
        "You'll have been saving up for months."
      ],
      [
        "Modal: will have been · Statement",
        "You'll have been learning for a long time."
      ],
      [
        "Modal: will have been · Statement",
        "He'll have been waiting a long time."
      ],
      [
        "Modal: will have been · Statement",
        "He'll have been saving up for months."
      ],
      [
        "Modal: will have been · Statement",
        "He'll have been learning for a long time."
      ],
      [
        "Modal: will have been · Statement",
        "She'll have been waiting a long time."
      ],
      [
        "Modal: will have been · Statement",
        "She'll have been saving up for months."
      ],
      [
        "Modal: will have been · Statement",
        "She'll have been learning for a long time."
      ],
      [
        "Modal: will have been · Statement",
        "We'll have been waiting a long time."
      ],
      [
        "Modal: will have been · Statement",
        "We'll have been saving up for months."
      ],
      [
        "Modal: will have been · Statement",
        "We'll have been learning for a long time."
      ],
      [
        "Modal: will have been · Statement",
        "They'll have been waiting a long time."
      ],
      [
        "Modal: will have been · Statement",
        "They'll have been saving up for months."
      ],
      [
        "Modal: will have been · Statement",
        "They'll have been learning for a long time."
      ],
      [
        "Modal: will have been · Statement",
        "My brother will have been waiting a long time."
      ],
      [
        "Modal: will have been · Statement",
        "My brother will have been saving up for months."
      ],
      [
        "Modal: will have been · Statement",
        "My brother will have been learning for a long time."
      ]
    ],
    "ancla": "By then, I'll have been building this for years.",
    "pool": [
      [
        "____ at this for years by then.   ·   been / have / I'll",
        "I'll have been at this for years by then."
      ],
      [
        "____ waiting a long time.   ·   been / have / They'll",
        "They'll have been waiting a long time."
      ],
      [
        "By then, ____ building this for years.   ·   been / have / I'll",
        "By then, I'll have been building this for years."
      ],
      [
        "____ waiting patiently.   ·   been / have / She'll",
        "She'll have been waiting patiently."
      ],
      [
        "____ working together for a decade.   ·   been / have / We'll",
        "We'll have been working together for a decade."
      ],
      [
        "____ saving up for months.   ·   been / have / He'll",
        "He'll have been saving up for months."
      ],
      [
        "By next year, ____ learning English for a long time.   ·   been / have / I'll",
        "By next year, I'll have been learning English for a long time."
      ],
      [
        "____ living there for years.   ·   been / have / They'll",
        "They'll have been living there for years."
      ]
    ]
  }
];
