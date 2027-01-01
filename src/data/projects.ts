export type TerminalTone = "prompt" | "command" | "muted" | "connected" | "info" | "success";

export type TerminalSegment = {
  text: string;
  tone?: TerminalTone;
};

export type TerminalLine = {
  segments: TerminalSegment[];
};

export type Project = {
  title: string;
  status: string;
  tags: string[];
  terminalOutput?: TerminalLine[];
  description: string;
  label: string;
  href?: string;
  image?: string;
};

const projects: Project[] = [
  {
    title: "vstudy",
    status: "Live",
    tags: ["Next.js", "TypeScript", "Turso"],
    description:
      "A free study timer with Pomodoro, stopwatch, and countdown modes. Each saved session adds time to a GitHub-style contribution grid, so you can see how much you studied each day. You can start a session without an account.",
    label: "Try vstudy",
    href: "https://vstudy.dev/",
    image: "/projects/vstudy.webp",
  },
  {
    title: "MatchDay",
    status: "In Progress",
    tags: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Twilio", "SaaS"],
    description:
      "MatchDay is a SaaS for amateur sports clubs that simplifies match-day logistics. Coaches, club managers, and parents coordinate attendance, carpooling, and reminders from one shared space, so every player gets to the match without the usual message-thread chaos.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/matchday$" },
          { text: " pnpm dev", tone: "command" },
        ],
      },
      { segments: [{ text: "> MatchDay dev", tone: "muted" }] },
      { segments: [{ text: "> next dev --turbopack", tone: "muted" }] },
      {
        segments: [
          {
            text: "Match-day workspace ready for clubs, coaches, and parents.",
            tone: "info",
          },
        ],
      },
      {
        segments: [
          {
            text: "Carpool coordination, secure reminders, and subscriptions in development.",
            tone: "success",
          },
        ],
      },
    ],
    label: "MatchDay is currently in private development",
  },
  {
    title: "CoreServe",
    status: "In Progress",
    tags: ["Node.js", "Express", "MariaDB", "Redis", "JWT", "API"],
    description:
      "CoreServe is a modular Node.js backend starter for building structured REST APIs. It includes JWT authentication, API key authorization, plan-based rate limiting, MariaDB integration, Redis-backed caching with graceful fallback, and Jest/Supertest coverage for core HTTP flows.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/CoreServe$" },
          { text: " pnpm dev", tone: "command" },
        ],
      },
      { segments: [{ text: "> CoreServe@1.0.1 dev", tone: "muted" }] },
      { segments: [{ text: "> NODE_ENV=dev node index.js", tone: "muted" }] },
      {
        segments: [{ text: "[11:42:11] Redis connected successfully.", tone: "connected" }],
      },
      {
        segments: [
          {
            text: "11:42:11 [INFO] CoreServe started at http://localhost:3002",
            tone: "info",
          },
        ],
      },
      {
        segments: [{ text: "11:42:11 [OK] MariaDB connection pool ready.", tone: "success" }],
      },
    ],
    label: "CoreServe on GitHub",
    href: "https://github.com/Vikbg/CoreServe",
  },
  {
    title: "OpenSource-Hub",
    status: "Done",
    tags: ["GitHub Actions", "JavaScript", "Open Source", "Automation"],
    description:
      "A guarded GitHub Actions toolkit for preparing and publishing open-source contributions. It creates or reuses a fork, opens a contribution branch, validates the change with project tests, and opens a draft pull request only after validation succeeds.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/OpenSource-Hub$" },
          { text: " npm test", tone: "command" },
        ],
      },
      { segments: [{ text: "Prepare contribution workflow ready.", tone: "info" }] },
      {
        segments: [
          { text: "Validation succeeded; draft pull request can be opened.", tone: "success" },
        ],
      },
    ],
    label: "OpenSource-Hub on GitHub",
    href: "https://github.com/Vikbg/OpenSource-Hub",
  },
  {
    title: "VECTOR",
    status: "In Progress",
    tags: ["Swift", "iOS", "Vision", "Core ML", "Swift Charts"],
    description:
      "A native iOS laboratory for measuring Call of Duty: Mobile training performance and testing sensitivity changes experimentally. VECTOR analyzes capture or imported clips locally, tracks aim metrics, and never reads game memory, injects code, or changes in-game settings.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/vector-codm-calibrator$" },
          { text: " xcodebuild test", tone: "command" },
        ],
      },
      { segments: [{ text: "Simulator XCTest coverage for metrics and export.", tone: "muted" }] },
      {
        segments: [{ text: "Live capture remains pending real-device acceptance.", tone: "info" }],
      },
    ],
    label: "VECTOR on GitHub",
    href: "https://github.com/Vikbg/vector-codm-calibrator",
  },
  {
    title: "vilang",
    status: "In Progress",
    tags: ["Assembly", "NASM", "x86-64", "Compiler", "Linux"],
    description:
      "An x86-64 Linux compiler prototype written in NASM assembly. The current CLI can check a source file, emit assembly, assemble and link a static ELF, and run a hello-world program while the lexer, type system, and borrow checker are still being built out.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/vilang$" },
          { text: " make && ./vilang run tests/hello.vi", tone: "command" },
        ],
      },
      { segments: [{ text: "Assembled static ELF with nasm and ld.", tone: "muted" }] },
      { segments: [{ text: "hello.vi smoke test completed.", tone: "success" }] },
    ],
    label: "vilang on GitHub",
    href: "https://github.com/Vikbg/vilang",
  },
  {
    title: "Presence",
    status: "Done",
    tags: ["Rust", "Tauri", "Discord", "Linux", "CLI"],
    description:
      "A Linux-first Discord Rich Presence controller built around a Rust daemon, a scriptable CLI, and a Tauri tray app. Profiles, timers, and activity state stay local, and the daemon keeps Discord presence alive after the CLI exits.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~$" },
          { text: ' presence start --title "Révision Olympiades" --timer', tone: "command" },
        ],
      },
      { segments: [{ text: "Daemon accepted the activity.", tone: "connected" }] },
      { segments: [{ text: "Presence stays active after the CLI exits.", tone: "success" }] },
    ],
    label: "Presence is currently in private development",
  },
  {
    title: "AI Guess",
    status: "In Progress",
    tags: ["TypeScript", "Next.js", "AI", "MongoDB", "Game"],
    description:
      "A perception game that asks whether an image is real or generated by AI. The web app includes progression, private multiplayer rooms, and server-authoritative scoring, with mobile and desktop clients planned in the same workspace.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/image-or-ia$" },
          { text: " pnpm dev", tone: "command" },
        ],
      },
      { segments: [{ text: "Core web gameplay and scoring ready.", tone: "info" }] },
      {
        segments: [
          { text: "Creator publishing and live multiplayer still planned.", tone: "muted" },
        ],
      },
    ],
    label: "AI Guess is currently in private development",
  },
  {
    title: "Focus",
    status: "In Progress",
    tags: ["Rust", "TypeScript", "Tauri", "Linux", "Privacy"],
    description:
      "A local-first, system-level focus environment for Linux that blocks distractions while keeping tools needed for mathematics, science, and programming available. Sessions fail closed, stay reboot-resistant, and do not require a cloud account.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/Focus$" },
          { text: " cargo test --workspace", tone: "command" },
        ],
      },
      {
        segments: [{ text: "Linux daemon and desktop shell in early development.", tone: "info" }],
      },
      { segments: [{ text: "Default-deny policy for locked focus sessions.", tone: "success" }] },
    ],
    label: "Focus is currently in private development",
  },
  {
    title: "Robotic Arm Control",
    status: "Paused",
    tags: ["Arduino", "C++", "Robotics", "I2C", "Rust CLI", "Wokwi"],
    description:
      "A 6-DOF robotic arm control system built around an Arduino Uno and a Wii Nunchuck. The project includes live joystick and accelerometer control, serial diagnostics, per-joint limits, smoothing, demo mode, record/replay support, calibration utilities, simulation assets, and a Rust desktop CLI for sending commands.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/robotic-arm-control$" },
          {
            text: " arduino-cli compile --fqbn arduino:avr:uno arduino/robotic_arm",
            tone: "command",
          },
        ],
      },
      {
        segments: [
          { text: "Sketch uses 9886 bytes (30%) of program storage space.", tone: "muted" },
        ],
      },
      {
        segments: [
          { text: "Global variables use 762 bytes (37%) of dynamic memory.", tone: "muted" },
        ],
      },
      {
        segments: [{ text: "Mode: NUNCHUCK | SERIAL | DEMO | REPLAY", tone: "info" }],
      },
      {
        segments: [{ text: "Serial diagnostics ready at 115200 baud.", tone: "success" }],
      },
    ],
    label: "Robotic Arm Control on GitHub",
    href: "https://github.com/Vikbg/robotic-arm-control",
  },
  {
    title: "Function Derivator",
    status: "Done",
    tags: ["Rust", "Parser", "AST", "CLI", "Symbolic Math"],
    description:
      "Symbolic differentiation engine in Rust. Parses expressions to an AST, applies differentiation and simplification rules, and exposes a concise CLI. Supports arithmetic, trigonometric and exponential functions, chain/product/quotient/power rules, and basic simplifications.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/function-derivator$" },
          { text: ' cargo run -- "sin(x^2)"', tone: "command" },
        ],
      },
      { segments: [{ text: "f(x)  = sin(x^2)", tone: "muted" }] },
      { segments: [{ text: "f'(x) = 2x * cos(x^2)", tone: "muted" }] },
    ],
    label: "Function Derivator on GitHub",
    href: "https://github.com/Vikbg/function-derivator",
  },
  {
    title: "Small Engine",
    status: "Paused",
    tags: ["C++", "OpenGL", "SDL3", "GLAD", "3D Engine"],
    description:
      "A small OpenGL engine starter written in C++. It uses SDL3 for windowing, GLAD for OpenGL initialization, and tinyobjloader for model loading. The engine currently supports OBJ models with MTL textures, light sources, fullscreen toggling, and WASD/ZQSD world-space movement.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/small-engine$" },
          { text: " cmake --build build", tone: "command" },
        ],
      },
      { segments: [{ text: "[build] Compiling engine sources", tone: "muted" }] },
      { segments: [{ text: "[build] Linking small-engine", tone: "muted" }] },
      { segments: [{ text: "OpenGL + SDL3 window ready.", tone: "info" }] },
      { segments: [{ text: "OBJ model loading and lights enabled.", tone: "success" }] },
    ],
    label: "Small Engine on GitHub",
    href: "https://github.com/Vikbg/small-engine",
  },
  {
    title: "pong-c",
    status: "Done",
    tags: ["C++", "ncurses", "CLI", "Game"],
    description:
      "A two-player terminal Pong written in C++20. It runs on Linux and macOS with ncurses, using arrow keys for one player and ZQSD for the other.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/pong-c$" },
          { text: " g++ -std=c++20 main.cpp -lncurses -o pong && ./pong", tone: "command" },
        ],
      },
      { segments: [{ text: "Two-player terminal match ready.", tone: "success" }] },
    ],
    label: "pong-c on GitHub",
    href: "https://github.com/Vikbg/pong-c",
  },
  {
    title: "Portfolio",
    status: "This Site",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GitHub Pages"],
    description:
      "Personal portfolio website built with Next.js and Tailwind CSS. Showcases projects, services, and contact information; includes CI and deployment configuration. Source for this site is available in the repository.",
    terminalOutput: [
      {
        segments: [
          { text: "viktor_srhk@pop-os", tone: "prompt" },
          { text: ":~/portfolio$" },
          { text: " pnpm build:pages", tone: "command" },
        ],
      },
      { segments: [{ text: "> Building static export with Next.js", tone: "muted" }] },
      {
        segments: [{ text: "Deployed to GitHub Pages.", tone: "info" }],
      },
    ],
    label: "Portfolio on GitHub",
    href: "https://github.com/Vikbg/portfolio",
  },
];

export default projects;
