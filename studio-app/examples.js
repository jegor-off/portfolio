/* Ready examples for the document list. All the content is invented. */
window.STUDIO_EXAMPLES = [
 {
  "id": "team",
  "kind": "chart",
  "title": "Urban Projects Office",
  "doc": {
   "nodes": {
    "n1": {
     "id": "n1",
     "kind": "role",
     "x": 320,
     "y": 0,
     "role": "Office director",
     "dept": "Management",
     "sched": "Mon–Fri",
     "color": "#2b27c4",
     "desc": "",
     "docs": [],
     "duties": [
      "Chooses the projects for the year",
      "Approves the budget"
     ],
     "emps": [
      {
       "name": "Anna White",
       "login": "",
       "avatar": ""
      }
     ]
    },
    "n2": {
     "id": "n2",
     "kind": "role",
     "x": 0,
     "y": 150,
     "role": "Design lead",
     "dept": "Design",
     "sched": "Mon–Fri",
     "color": "#0f766e",
     "desc": "",
     "docs": [],
     "duties": [
      "Keeps one style across projects",
      "Runs layout reviews"
     ],
     "emps": [
      {
       "name": "Olivia Green",
       "login": "",
       "avatar": ""
      }
     ]
    },
    "n3": {
     "id": "n3",
     "kind": "role",
     "x": 320,
     "y": 150,
     "role": "Project lead",
     "dept": "Projects",
     "sched": "Mon–Fri",
     "color": "#7c3aed",
     "desc": "",
     "docs": [],
     "duties": [
      "Keeps the work plan",
      "Meets the residents"
     ],
     "emps": [
      {
       "name": "David Miller",
       "login": "",
       "avatar": ""
      }
     ]
    },
    "n4": {
     "id": "n4",
     "kind": "role",
     "x": 640,
     "y": 150,
     "role": "Workshop lead",
     "dept": "Production",
     "sched": "Mon–Fri",
     "color": "#be185d",
     "desc": "",
     "docs": [],
     "duties": [
      "Plans the workshop schedule",
      "Buys materials"
     ],
     "emps": [
      {
       "name": "Arthur Bell",
       "login": "",
       "avatar": ""
      }
     ]
    },
    "n5": {
     "id": "n5",
     "kind": "role",
     "x": 0,
     "y": 300,
     "role": "Architect",
     "dept": "Squares and yards",
     "sched": "Mon–Fri",
     "color": "#0f766e",
     "desc": "",
     "docs": [],
     "duties": [
      "Draws site plans"
     ],
     "emps": [
      {
       "name": "Irene Wood",
       "login": "",
       "avatar": ""
      }
     ]
    },
    "n6": {
     "id": "n6",
     "kind": "role",
     "x": 320,
     "y": 300,
     "role": "Researcher",
     "dept": "Surveys",
     "sched": "Mon–Fri",
     "color": "#6d28d9",
     "desc": "",
     "docs": [],
     "duties": [
      "Collects residents’ opinions"
     ],
     "emps": [
      {
       "name": "Julia King",
       "login": "",
       "avatar": ""
      },
      {
       "name": "Nick Young",
       "login": "",
       "avatar": ""
      }
     ]
    },
    "n7": {
     "id": "n7",
     "kind": "role",
     "x": 640,
     "y": 300,
     "role": "Carpenter",
     "dept": "Benches",
     "sched": "Mon–Fri",
     "color": "#c2410c",
     "desc": "",
     "docs": [],
     "duties": [
      "Makes street furniture"
     ],
     "emps": [
      {
       "name": "Paul Adams",
       "login": "",
       "avatar": ""
      }
     ]
    },
    "n8": {
     "id": "n8",
     "kind": "role",
     "x": 320,
     "y": 450,
     "role": "Installation crew",
     "dept": "On-site work",
     "sched": "Mon–Fri",
     "color": "#1d4ed8",
     "desc": "",
     "docs": [],
     "duties": [
      "Puts everything in place",
      "Checks safety"
     ],
     "emps": []
    }
   },
   "conns": [
    {
     "from": "n1",
     "to": "n2",
     "color": "#8b8b8b"
    },
    {
     "from": "n1",
     "to": "n3",
     "color": "#8b8b8b"
    },
    {
     "from": "n1",
     "to": "n4",
     "color": "#8b8b8b"
    },
    {
     "from": "n2",
     "to": "n5",
     "color": "#8b8b8b"
    },
    {
     "from": "n3",
     "to": "n6",
     "color": "#8b8b8b"
    },
    {
     "from": "n4",
     "to": "n7",
     "color": "#8b8b8b"
    },
    {
     "from": "n5",
     "to": "n8",
     "color": "#8b8b8b",
     "docs": [
      {
       "type": "reg",
       "title": "Drawing standards",
       "desc": "What a plan must show before it goes to the site.",
       "url": ""
      }
     ]
    },
    {
     "from": "n6",
     "to": "n8",
     "color": "#8b8b8b"
    },
    {
     "from": "n7",
     "to": "n8",
     "color": "#8b8b8b",
     "docs": [
      {
       "type": "agr",
       "title": "Furniture handover",
       "desc": "Who accepts the benches and how they are checked.",
       "url": ""
      }
     ]
    }
   ]
  }
 },
 {
  "id": "path",
  "kind": "chart",
  "title": "From idea to installation",
  "doc": {
   "nodes": {
    "n1": {
     "id": "n1",
     "kind": "role",
     "x": 320,
     "y": 0,
     "role": "Idea",
     "dept": "Anyone on the team",
     "sched": "Step 1",
     "color": "#2b27c4",
     "desc": "",
     "docs": [],
     "duties": [
      "Describe the place and the problem in two sentences"
     ],
     "emps": []
    },
    "n2": {
     "id": "n2",
     "kind": "role",
     "x": 320,
     "y": 150,
     "role": "Survey",
     "dept": "Researcher",
     "sched": "Step 2",
     "color": "#6d28d9",
     "desc": "",
     "docs": [],
     "duties": [
      "Talk to the residents",
      "Write down what they need"
     ],
     "emps": []
    },
    "n3": {
     "id": "n3",
     "kind": "role",
     "x": 100,
     "y": 300,
     "role": "Drawing",
     "dept": "Architect",
     "sched": "Step 3",
     "color": "#0f766e",
     "desc": "",
     "docs": [],
     "duties": [
      "Draw the site plan",
      "Show it to the design lead"
     ],
     "emps": []
    },
    "n4": {
     "id": "n4",
     "kind": "role",
     "x": 540,
     "y": 300,
     "role": "Budget",
     "dept": "Project lead",
     "sched": "Step 3",
     "color": "#be185d",
     "desc": "",
     "docs": [],
     "duties": [
      "List the materials",
      "Agree on the costs"
     ],
     "emps": []
    },
    "n5": {
     "id": "n5",
     "kind": "role",
     "x": 320,
     "y": 450,
     "role": "Workshop",
     "dept": "Carpenter",
     "sched": "Step 4",
     "color": "#c2410c",
     "desc": "",
     "docs": [],
     "duties": [
      "Build the furniture",
      "Check it before it leaves"
     ],
     "emps": []
    },
    "n6": {
     "id": "n6",
     "kind": "role",
     "x": 320,
     "y": 600,
     "role": "Installation",
     "dept": "Installation crew",
     "sched": "Step 5",
     "color": "#1d4ed8",
     "desc": "",
     "docs": [],
     "duties": [
      "Put everything in place",
      "Check safety"
     ],
     "emps": []
    }
   },
   "conns": [
    {
     "from": "n1",
     "to": "n2",
     "color": "#8b8b8b"
    },
    {
     "from": "n2",
     "to": "n3",
     "color": "#8b8b8b"
    },
    {
     "from": "n2",
     "to": "n4",
     "color": "#8b8b8b"
    },
    {
     "from": "n3",
     "to": "n5",
     "color": "#8b8b8b",
     "docs": [
      {
       "type": "reg",
       "title": "Site plan",
       "desc": "What the plan must show.",
       "url": ""
      }
     ]
    },
    {
     "from": "n4",
     "to": "n5",
     "color": "#8b8b8b",
     "docs": [
      {
       "type": "agr",
       "title": "Approved budget",
       "desc": "Who agrees on the costs.",
       "url": ""
      }
     ]
    },
    {
     "from": "n5",
     "to": "n6",
     "color": "#8b8b8b"
    }
   ]
  }
 },
 {
  "id": "page",
  "kind": "hub",
  "title": "Urban Projects Office",
  "doc": {
   "v": 1,
   "docTitle": "Urban Projects Office",
   "pageTitle": "Urban Projects Office",
   "lang": "en",
   "sdk": false,
   "lib": {
    "colors": [],
    "badges": {},
    "icons": {},
    "chatBadges": {}
   },
   "hero": {
    "kicker": "Team page",
    "titleMain": "Urban",
    "titleAccent": "Projects Office",
    "accentNewLine": false,
    "lead": "Who does what, where the documents are and who to ask.",
    "sub": "An example with made-up data.",
    "image": "",
    "logo": "",
    "stats": [],
    "actions": [
     {
      "id": "h1",
      "label": "See the team",
      "kind": "section",
      "target": "chart",
      "size": "md",
      "variant": "solid"
     },
     {
      "id": "h2",
      "label": "Find a document",
      "kind": "section",
      "target": "table",
      "size": "md",
      "variant": "outline"
     }
    ]
   },
   "sections": [
    {
     "id": "cards",
     "type": "tiles",
     "title": "Start here",
     "accent": "#2b27c4",
     "grid": "220",
     "tiles": [
      {
       "id": "t1",
       "title": "Start a project",
       "subtitle": "What to agree on before the first drawing.",
       "href": "demo.html#hub-section-chart",
       "badge": "article",
       "icon": "doc",
       "preview": "",
       "status": "",
       "size": "md",
       "actions": [
        {
         "id": "t1-a",
         "label": "Show the steps",
         "kind": "details",
         "text": "Describe the place, name the project lead and agree on the date of the first survey.",
         "size": "sm",
         "variant": "soft"
        }
       ]
      },
      {
       "id": "t2",
       "title": "Book the workshop",
       "subtitle": "Benches, planters and test samples.",
       "href": "demo.html#hub-section-contacts",
       "badge": "form",
       "icon": "card",
       "preview": "",
       "status": "",
       "size": "md",
       "actions": [
        {
         "id": "t2-a",
         "label": "What to send",
         "kind": "details",
         "text": "Send the drawing, the material and the date you need it. The workshop lead confirms the slot.",
         "size": "sm",
         "variant": "soft"
        }
       ]
      },
      {
       "id": "t3",
       "title": "Before going on site",
       "subtitle": "A short list for the installation crew.",
       "href": "demo.html#hub-section-table",
       "badge": "list",
       "icon": "list",
       "preview": "",
       "status": "",
       "size": "md",
       "actions": [
        {
         "id": "t3-a",
         "label": "Open the list",
         "kind": "details",
         "text": "Check the plan, the tools and the safety kit. Tell the residents when the work starts.",
         "size": "sm",
         "variant": "soft"
        }
       ]
      }
     ]
    },
    {
     "id": "chart",
     "type": "charts",
     "title": "How the office works",
     "accent": "#7c3aed",
     "charts": [
      {
       "id": "ch1",
       "sourceId": "",
       "srcUpdated": 0,
       "title": "Urban Projects Office",
       "nodes": {
        "n1": {
         "id": "n1",
         "kind": "role",
         "x": 320,
         "y": 0,
         "role": "Office director",
         "dept": "Management",
         "sched": "Mon–Fri",
         "color": "#2b27c4",
         "desc": "",
         "docs": [],
         "duties": [
          "Chooses the projects for the year",
          "Approves the budget"
         ],
         "emps": [
          {
           "name": "Anna White",
           "login": "",
           "avatar": ""
          }
         ]
        },
        "n2": {
         "id": "n2",
         "kind": "role",
         "x": 0,
         "y": 150,
         "role": "Design lead",
         "dept": "Design",
         "sched": "Mon–Fri",
         "color": "#0f766e",
         "desc": "",
         "docs": [],
         "duties": [
          "Keeps one style across projects",
          "Runs layout reviews"
         ],
         "emps": [
          {
           "name": "Olivia Green",
           "login": "",
           "avatar": ""
          }
         ]
        },
        "n3": {
         "id": "n3",
         "kind": "role",
         "x": 320,
         "y": 150,
         "role": "Project lead",
         "dept": "Projects",
         "sched": "Mon–Fri",
         "color": "#7c3aed",
         "desc": "",
         "docs": [],
         "duties": [
          "Keeps the work plan",
          "Meets the residents"
         ],
         "emps": [
          {
           "name": "David Miller",
           "login": "",
           "avatar": ""
          }
         ]
        },
        "n4": {
         "id": "n4",
         "kind": "role",
         "x": 640,
         "y": 150,
         "role": "Workshop lead",
         "dept": "Production",
         "sched": "Mon–Fri",
         "color": "#be185d",
         "desc": "",
         "docs": [],
         "duties": [
          "Plans the workshop schedule",
          "Buys materials"
         ],
         "emps": [
          {
           "name": "Arthur Bell",
           "login": "",
           "avatar": ""
          }
         ]
        },
        "n5": {
         "id": "n5",
         "kind": "role",
         "x": 0,
         "y": 300,
         "role": "Architect",
         "dept": "Squares and yards",
         "sched": "Mon–Fri",
         "color": "#0f766e",
         "desc": "",
         "docs": [],
         "duties": [
          "Draws site plans"
         ],
         "emps": [
          {
           "name": "Irene Wood",
           "login": "",
           "avatar": ""
          }
         ]
        },
        "n6": {
         "id": "n6",
         "kind": "role",
         "x": 320,
         "y": 300,
         "role": "Researcher",
         "dept": "Surveys",
         "sched": "Mon–Fri",
         "color": "#6d28d9",
         "desc": "",
         "docs": [],
         "duties": [
          "Collects residents’ opinions"
         ],
         "emps": [
          {
           "name": "Julia King",
           "login": "",
           "avatar": ""
          },
          {
           "name": "Nick Young",
           "login": "",
           "avatar": ""
          }
         ]
        },
        "n7": {
         "id": "n7",
         "kind": "role",
         "x": 640,
         "y": 300,
         "role": "Carpenter",
         "dept": "Benches",
         "sched": "Mon–Fri",
         "color": "#c2410c",
         "desc": "",
         "docs": [],
         "duties": [
          "Makes street furniture"
         ],
         "emps": [
          {
           "name": "Paul Adams",
           "login": "",
           "avatar": ""
          }
         ]
        },
        "n8": {
         "id": "n8",
         "kind": "role",
         "x": 320,
         "y": 450,
         "role": "Installation crew",
         "dept": "On-site work",
         "sched": "Mon–Fri",
         "color": "#1d4ed8",
         "desc": "",
         "docs": [],
         "duties": [
          "Puts everything in place",
          "Checks safety"
         ],
         "emps": []
        }
       },
       "conns": [
        {
         "from": "n1",
         "to": "n2",
         "color": "#8b8b8b"
        },
        {
         "from": "n1",
         "to": "n3",
         "color": "#8b8b8b"
        },
        {
         "from": "n1",
         "to": "n4",
         "color": "#8b8b8b"
        },
        {
         "from": "n2",
         "to": "n5",
         "color": "#8b8b8b"
        },
        {
         "from": "n3",
         "to": "n6",
         "color": "#8b8b8b"
        },
        {
         "from": "n4",
         "to": "n7",
         "color": "#8b8b8b"
        },
        {
         "from": "n5",
         "to": "n8",
         "color": "#8b8b8b",
         "docs": [
          {
           "type": "reg",
           "title": "Drawing standards",
           "desc": "What a plan must show before it goes to the site.",
           "url": ""
          }
         ]
        },
        {
         "from": "n6",
         "to": "n8",
         "color": "#8b8b8b"
        },
        {
         "from": "n7",
         "to": "n8",
         "color": "#8b8b8b",
         "docs": [
          {
           "type": "agr",
           "title": "Furniture handover",
           "desc": "Who accepts the benches and how they are checked.",
           "url": ""
          }
         ]
        }
       ],
       "settings": {}
      }
     ]
    },
    {
     "id": "table",
     "type": "table",
     "title": "Documents",
     "accent": "#0f766e",
     "view": "table",
     "search": true,
     "collapsible": false,
     "cols": [
      {
       "id": "d",
       "name": "Document",
       "kind": "title"
      },
      {
       "id": "u",
       "name": "When you need it",
       "kind": "text"
      },
      {
       "id": "o",
       "name": "Owner",
       "kind": "tags"
      }
     ],
     "rows": [
      {
       "id": "r0",
       "c": {
        "d": {
         "t": "Drawing standards"
        },
        "u": {
         "t": "Before a plan goes to the site."
        },
        "o": {
         "t": "Olivia Green"
        }
       }
      },
      {
       "id": "r1",
       "c": {
        "d": {
         "t": "Survey form"
        },
        "u": {
         "t": "When you talk to residents."
        },
        "o": {
         "t": "Julia King"
        }
       }
      },
      {
       "id": "r2",
       "c": {
        "d": {
         "t": "Materials request"
        },
        "u": {
         "t": "Before the workshop starts."
        },
        "o": {
         "t": "Arthur Bell"
        }
       }
      },
      {
       "id": "r3",
       "c": {
        "d": {
         "t": "Furniture handover"
        },
        "u": {
         "t": "When the benches are ready."
        },
        "o": {
         "t": "Paul Adams"
        }
       }
      }
     ]
    },
    {
     "id": "contacts",
     "type": "contacts",
     "title": "Who to ask",
     "accent": "#be185d",
     "groups": [
      {
       "id": "g1",
       "title": "Projects",
       "description": "Plans, dates and meetings with residents.",
       "handleIcon": "id",
       "people": [
        {
         "id": "p1",
         "name": "David Miller",
         "role": "Project lead",
         "handle": "@david.m",
         "photo": ""
        },
        {
         "id": "p2",
         "name": "Julia King",
         "role": "Researcher",
         "handle": "@julia.k",
         "photo": ""
        }
       ]
      },
      {
       "id": "g2",
       "title": "Design and workshop",
       "description": "Drawings, furniture and materials.",
       "handleIcon": "id",
       "people": [
        {
         "id": "p3",
         "name": "Olivia Green",
         "role": "Design lead",
         "handle": "@olivia.g",
         "photo": ""
        },
        {
         "id": "p4",
         "name": "Arthur Bell",
         "role": "Workshop lead",
         "handle": "@arthur.b",
         "photo": ""
        }
       ]
      }
     ]
    },
    {
     "id": "faq",
     "type": "content",
     "title": "Questions and answers",
     "style": "faq",
     "accent": "#c2410c",
     "blocks": [
      {
       "id": "q1",
       "title": "Who approves a new project?",
       "text": "The office director, once a year, together with the budget."
      },
      {
       "id": "q2",
       "title": "Where do residents’ opinions go?",
       "text": "The researcher collects them and passes them to the project lead before the first drawing."
      },
      {
       "id": "q3",
       "title": "Who accepts finished furniture?",
       "text": "The installation crew checks every bench before it leaves the workshop."
      }
     ]
    }
   ]
  }
 },
 {
  "id": "week",
  "kind": "hub",
  "title": "Your first week",
  "doc": {
   "v": 1,
   "docTitle": "Your first week",
   "pageTitle": "Your first week",
   "lang": "en",
   "sdk": false,
   "lib": {
    "colors": [],
    "badges": {},
    "icons": {},
    "chatBadges": {}
   },
   "hero": {
    "kicker": "For new team members",
    "titleMain": "Your",
    "titleAccent": "first week",
    "accentNewLine": false,
    "lead": "What happens each day, who helps you and what to ask.",
    "sub": "An example with made-up data.",
    "image": "",
    "logo": "",
    "stats": [],
    "actions": [
     {
      "id": "h1",
      "label": "See the plan",
      "kind": "section",
      "target": "plan",
      "size": "md",
      "variant": "solid"
     },
     {
      "id": "h2",
      "label": "Find your mentor",
      "kind": "section",
      "target": "people",
      "size": "md",
      "variant": "outline"
     }
    ]
   },
   "sections": [
    {
     "id": "plan",
     "type": "content",
     "title": "The plan",
     "style": "steps",
     "accent": "#2b27c4",
     "blocks": [
      {
       "id": "s1",
       "title": "Day 1",
       "text": "Check your access and meet your mentor."
      },
      {
       "id": "s2",
       "title": "Days 2–4",
       "text": "Read one finished project and visit the workshop."
      },
      {
       "id": "s3",
       "title": "Day 5",
       "text": "Go over the week with your mentor and choose your first task."
      }
     ]
    },
    {
     "id": "people",
     "type": "contacts",
     "title": "Who helps you",
     "accent": "#be185d",
     "groups": [
      {
       "id": "g1",
       "title": "Your first contacts",
       "description": "Write to them with any question.",
       "handleIcon": "id",
       "people": [
        {
         "id": "p1",
         "name": "David Miller",
         "role": "Mentor",
         "handle": "@david.m",
         "photo": ""
        },
        {
         "id": "p2",
         "name": "Olivia Green",
         "role": "Design lead",
         "handle": "@olivia.g",
         "photo": ""
        }
       ]
      }
     ]
    },
    {
     "id": "docs",
     "type": "table",
     "title": "What to read",
     "accent": "#0f766e",
     "view": "table",
     "search": false,
     "collapsible": false,
     "cols": [
      {
       "id": "d",
       "name": "Document",
       "kind": "title"
      },
      {
       "id": "u",
       "name": "Why",
       "kind": "text"
      }
     ],
     "rows": [
      {
       "id": "r0",
       "c": {
        "d": {
         "t": "Drawing standards"
        },
        "u": {
         "t": "How plans look in our office."
        }
       }
      },
      {
       "id": "r1",
       "c": {
        "d": {
         "t": "Safety on site"
        },
        "u": {
         "t": "Before your first visit."
        }
       }
      }
     ]
    },
    {
     "id": "faq",
     "type": "content",
     "title": "Questions and answers",
     "style": "faq",
     "accent": "#c2410c",
     "blocks": [
      {
       "id": "q1",
       "title": "What if my access does not work?",
       "text": "Tell your mentor on the first day, they will send the request."
      },
      {
       "id": "q2",
       "title": "Can I choose my first task?",
       "text": "Yes. Pick one with your mentor on Friday."
      }
     ]
    }
   ]
  }
 }
];
