/*
 * PROJECTS — edit this one file to add, remove or reorder projects.
 * Order in the array = order on the page.
 *
 * Two kinds of project:
 *
 * 1) FEATURED (big full-width block, like a flagship product): set  featured: true
 *      kicker, title, tagline, text, tags, images, shots (labels for the image tabs),
 *      features: [{ title, text, ai }]       feature cards (ai: true adds an "AI" mark)
 *      flowTitle, flowText, flow: [{ title, text }]   "how it works" steps
 *
 * 2) GRID CARD (under "Selected work"): leave featured out
 *      badges   small labels, e.g. ["AI", "MOBILE"]
 *      title, subtitle, text, tags
 *      images   paths in images/... (first = cover). [] = no image, shows an icon panel
 *      links    [{ label, url, icon }]  icon: "web" | "play" | "apple" | "github"
 *      wide     true = card spans two columns
 *      layout   "phones" = show the first 3 images side by side (for phone screenshots)
 *
 * Any project: hidden: true keeps it in the file but off the page.
 * Put new images in images/projects/.
 */
window.PROJECTS = [
  // ===================== FEATURED =====================
  {
    id: "bella",
    featured: true,
    kicker: "AI assistant",
    title: "Bella",
    tagline: "An AI assistant that joins your meetings, takes the notes and reminds you what to do next.",
    text: "Bella enters the call, captures the conversation and turns speech into text. It then writes the notes and key points, pulls out the action items and nudges you before each one is due, so the follow-up work after every call gets done.",
    tags: ["AI agent", "Transcription", "Summaries", "Action items", "Reminders"],
    images: ["images/projects/bella-orb-1-cover.png", "images/projects/bella-orb-2-workflow.png"],
    shots: ["Meeting notes", "Workflow"],
    features: [
      { title: "Joins the meeting", text: "Bella enters the call and records the conversation." },
      { title: "Transcribes", text: "Turns the speech into text you can read back.", ai: true },
      { title: "Summarises", text: "Writes the notes and the key points of the call.", ai: true },
      { title: "Pulls out tasks", text: "Finds the action items in what was said.", ai: true },
      { title: "Reminds you", text: "Nudges you before each task is due." },
      { title: "Agenda aware", text: "Tracks the agenda and discussion points, and tells you when time is running out." }
    ],
    flowTitle: "From meeting to finished task",
    flowText: "How Bella handles the follow-up work after every call.",
    flow: [
      { title: "Join", text: "Bella enters the meeting" },
      { title: "Record & transcribe", text: "Captures the conversation and turns speech into text" },
      { title: "Summarise", text: "Writes notes and key points" },
      { title: "Add tasks & remind", text: "Pulls out the action items and nudges you before they're due" }
    ]
  },
  {
    id: "rayyan",
    featured: true,
    kicker: "Autonomous web agent",
    title: "Rayyan",
    tagline: "A web agent that uses the ChatGPT API to run executive searches across the live web.",
    text: "The client describes who they need. Rayyan plans the search with the ChatGPT API and picks each next step, and a reverse tunnel connects the AI to a browser that opens and reads the pages, compares the profiles and returns findings for the client to review.",
    tags: ["ChatGPT API", "Autonomous agent", "Browser automation", "Reverse tunnel"],
    images: ["images/projects/rayyan-orb-1-cover.png", "images/projects/rayyan-orb-2-architecture.png"],
    shots: ["Live search", "Architecture"],
    features: [
      { title: "Understands the brief", text: "Reads a plain-English search brief, like \"finance leaders with retail experience\".", ai: true },
      { title: "Plans each step", text: "The ChatGPT API plans the search and picks the next step.", ai: true },
      { title: "Browses the live web", text: "A real browser opens and reads web pages for the agent." },
      { title: "Reverse tunnel", text: "Connects the AI service to the browser environment that does the searching." },
      { title: "Compares profiles", text: "Weighs the people it finds against the brief.", ai: true },
      { title: "Client review", text: "Findings come back for the client to review." }
    ],
    flowTitle: "How Rayyan reaches the web",
    flowText: "A reverse tunnel links the AI to a browser that does the searching.",
    flow: [
      { title: "Search brief", text: "The client says who they need" },
      { title: "ChatGPT API", text: "Plans the search and picks the next step" },
      { title: "Reverse tunnel → browser", text: "Opens pages and reads them" },
      { title: "Results", text: "Findings returned for the client to review" }
    ]
  },

  // ===================== SELECTED WORK (grid) =====================
  {
    id: "swappin-numbers",
    badges: ["AI", "CHATBOT"],
    title: "Swappin Numbers",
    subtitle: "AI credit-score chatbot",
    text: "An AI chatbot that helps US users understand their credit score and learn how to improve it. It explains what is holding a score back, suggests next steps and can help draft a dispute letter.",
    tags: ["AI chatbot", "Mobile", "Credit reports"],
    images: ["images/projects/swappin-1-cover.png", "images/projects/swappin-2-flow.png"]
  },
  {
    id: "qlu-world-desktop",
    badges: ["REAL-TIME"],
    title: "QLU World Desktop",
    subtitle: "Virtual office · Electron + React",
    text: "Knock-to-join rooms, LiveKit audio and video, in-call screen sharing, AI-assisted scheduling and a shared canvas for remote teams.",
    tags: ["Electron", "React", "Node.js", "PostgreSQL", "LiveKit"],
    images: ["images/qlu-world-desktop/3.png", "images/qlu-world-desktop/1.png", "images/qlu-world-desktop/2.png", "images/qlu-world-desktop/4.png", "images/qlu-world-desktop/5.png"],
    links: [{ label: "QLU World website", url: "https://www.qlu.ai/virtual-office", icon: "web" }]
  },
  {
    id: "qlu-world-mobile",
    badges: ["MOBILE"],
    title: "QLU World Mobile",
    subtitle: "Virtual office · iOS & Android",
    text: "The same office in your pocket: Flutter with BLoC for chat, calls and screen sharing on a Node.js and PostgreSQL backend. Live on both app stores.",
    tags: ["Flutter", "BLoC", "Node.js", "PostgreSQL", "LiveKit"],
    layout: "phones",
    images: ["images/qlu-world-mobile/2.png", "images/qlu-world-mobile/1.png", "images/qlu-world-mobile/3.png"],
    links: [
      { label: "QLU World on Google Play", url: "https://play.google.com/store/apps/details?id=ai.qlu.qluworld.android&hl=en", icon: "play" },
      { label: "QLU World on the App Store", url: "https://apps.apple.com/us/app/qlu-world/id6753807356", icon: "apple" }
    ]
  },
  {
    id: "qlu-social",
    badges: ["MOBILE"],
    title: "QLU Social",
    subtitle: "Professional networking · iOS & Android",
    text: "Networking app with live audio and video rooms on LiveKit, Firebase Authentication and push notifications, built in Flutter on Node.js and PostgreSQL.",
    tags: ["Flutter", "Node.js", "PostgreSQL", "LiveKit", "Firebase"],
    layout: "phones",
    images: ["images/qlu-social/3.png", "images/qlu-social/1.png", "images/qlu-social/4.png", "images/qlu-social/2.png"],
    links: [
      { label: "QLU Social on Google Play", url: "https://play.google.com/store/apps/details?id=qlupod.user.v1&hl=en", icon: "play" },
      { label: "QLU Social on the App Store", url: "https://apps.apple.com/us/app/qlu-social/id6472044990", icon: "apple" }
    ]
  },
  {
    id: "finance-automation",
    badges: ["AI", "AUTOMATION"],
    title: "AI Finance Workflow Automation",
    subtitle: "Autonomous agents for operations",
    text: "Autonomous AI agents built on OpenAI APIs that automate finance-related workflows and multi-step operational tasks.",
    tags: ["OpenAI API", "Autonomous agents", "Workflows"],
    images: [],
    icon: ["openai-api", "agent", "workflow", "finance-ops"]
  },
  {
    id: "cross-platform-chatbots",
    badges: ["AI", "CHATBOTS"],
    title: "Cross-Platform AI Chatbots",
    subtitle: "Web, desktop and mobile",
    text: "AI chatbots for web, desktop and mobile, built with React.js, Electron.js and Flutter on top of backend services.",
    tags: ["React.js", "Electron.js", "Flutter", "Node.js"],
    images: [],
    icon: ["react", "electron", "flutter", "backend"]
  },
  {
    id: "social-chat-backend",
    badges: ["REAL-TIME", "BACKEND"],
    title: "Social App Chat Backend",
    subtitle: "Event-driven messaging",
    text: "Real-time chat backend for a social application: MQTT messaging and Redis with event-driven services, plus cron jobs and timers for scheduled messages.",
    tags: ["MQTT", "Redis", "Event-driven", "Cron jobs", "Timers"],
    images: [],
    icon: ["mqtt", "redis", "events", "cron"]
  }
];
