import claimsPoster from "@/assets/recordings/claims.webp";
import claimsVideo from "@/assets/recordings/claims.mp4";
import mapPoster from "@/assets/recordings/map.webp";
import mapVideo from "@/assets/recordings/map.mp4";

type Recording = { src: string; poster: string; label: string };

export type FeaturedProject = {
  id: "map" | "claims" | "repo" | "voice";
  name: string;
  /** Three to six words on what it does. */
  gist: string;
  points: string[];
  stack: string;
  repo: string;
  /** Projects without a recording show a terminal instead. */
  recording?: Recording;
};

export type SmallProject = {
  name: string;
  summary: string;
  points: string[];
  stack: string;
  /** Left out when the code is not public. */
  repo?: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "map",
    name: "Spatial visualisation tool",
    gist: "See India's economy by district",
    points: [
      "Opens any state into its districts, shaded by GDP.",
      "Charts how each sector contributes, year by year.",
      "Compares states on a second map of Covid data.",
    ],
    stack: "React, Leaflet, Chart.js, Tailwind CSS",
    repo: "vGIS",
    recording: {
      src: mapVideo,
      poster: mapPoster.src,
      label:
        "Recording: clicking a state on a map of India opens its district map and a chart of GDP by sector",
    },
  },
  {
    id: "claims",
    name: "Claims management system",
    gist: "Insurance claims, from filing to approval",
    points: [
      "Patients submit a claim with its documents, then track its status.",
      "Insurers review it, adjust the amount, comment, and approve or reject.",
      "Each side signs in to its own dashboard.",
    ],
    stack: "React, TypeScript, Node.js, Express, MongoDB, AWS",
    repo: "Claims_MangementP",
    recording: {
      src: claimsVideo,
      poster: claimsPoster.src,
      label: "Recording: an insurer opens a pending claim, adds a comment and approves it",
    },
  },
  {
    id: "repo",
    name: "Chat with a GitHub repo",
    gist: "Ask a codebase anything",
    points: [
      "Splits the code into small overlapping chunks and turns them into embeddings.",
      "Finds the chunks closest to your question with a FAISS index.",
      "Hands only those to the model, which writes the answer.",
    ],
    stack: "Python, RAG, FAISS, Gemini API, Ollama",
    repo: "repohelp",
  },
  {
    id: "voice",
    name: "Realtime voice translator",
    gist: "Live English to Japanese speech",
    points: [
      "Listens to your microphone and turns speech into text.",
      "Translates the text into Japanese.",
      "Speaks it aloud with VOICEVOX, a Japanese voice engine running in Docker.",
    ],
    stack: "Python, SpeechRecognition, VOICEVOX, Docker",
    repo: "LinguasyncV2",
  },
];

export const smallProjects: SmallProject[] = [
  {
    name: "Shell Ring",
    summary: "Pong and Snake in the terminal.",
    points: [
      "Pong is for two, on one keyboard or over the local network.",
      "Snake is for one player, or up to four over the network.",
      "One launcher menu opens both games.",
    ],
    stack: "Python, curses, sockets",
    repo: "Shell_Ring",
  },
  {
    name: "Influencer selection algorithm",
    summary: "Finds which creators get the best engagement.",
    points: [
      "Groups videos by the face that appears most, using DeepFace.",
      "Videos without a face are matched by their closing frame.",
      "Ranks each creator by average engagement.",
    ],
    stack: "Python, OpenCV, MediaPipe, DeepFace",
    repo: "Influencer-anaysis",
  },
  {
    name: "Blog application",
    summary: "Minimal configuration, just content.",
    points: [
      "Sign up, write posts and manage your own.",
      "Built twice: as a monolith and as microservices.",
      "GitHub Actions deploys the client to AWS.",
    ],
    stack: "React, TypeScript, Node.js, MongoDB, AWS",
    repo: "blog",
  },
  {
    name: "Library management system",
    summary: "A library app for phones.",
    points: ["The public code covers sign-up and login, built on Firebase."],
    stack: "Flutter, Dart, Firebase",
    repo: "LMS",
  },
  {
    name: "Spotify playlist downloader",
    summary: "Turns a playlist into MP3 files.",
    points: [
      "Reads each track from the Spotify API.",
      "Finds the closest match on YouTube and saves it as an MP3.",
    ],
    stack: "Python, Flask, Spotify API",
    repo: "Spotube",
  },
  {
    name: "URL shortener",
    summary: "Makes long links short.",
    points: ["A Go service, with Redis alongside Postgres."],
    stack: "Go, Gin, Postgres, Redis",
  },
];

export type Job = {
  title: string;
  company: string;
  dates: string;
  points: string[];
  stack: string;
};

/** Newest first. */
export const jobs: Job[] = [
  {
    title: "Software Engineer",
    company: "Hivel",
    dates: "Aug 2025 – Current",
    points: ["Working on the core product."],
    stack: "React, Java, Spring Boot, Postgres, Docker",
  },
  {
    title: "Software Intern",
    company: "STF-LTD",
    dates: "Jul – Aug 2024",
    points: [
      "Built features for an enterprise HR web app, in the module that calculates employee benefits.",
      // The invisible \u2060 keeps "on-premise" on one line.
      "Set up CI/CD pipelines in Azure DevOps that deployed to on-\u2060premise servers.",
    ],
    stack: "Angular, Azure DevOps, service workers",
  },
];
