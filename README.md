# Trip Planner AI ✈️🗺️

An AI-powered, structured travel itinerary planner built with React, Express, Tailwind CSS, and Google Gemini API. This app transforms natural language trip descriptions into interactive, day-by-day travel schedules with real-time editing, stop reordering, day deletion, and AI refinement.

---

## 🚀 Setup & Running Instructions

### Prerequisites
- Node.js (v18+)
- Gemini API Key (or set `GEMINI_API_KEY` in environment)

### 1. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 2. Environment Configuration
Create or configure `.env` at the root of the project:
```env
# Gemini API Key (accessed securely via server proxy in server.ts)
GEMINI_API_KEY="your-gemini-api-key-here"
```

### 3. Development Mode
Run the Express + Vite server locally:
```bash
npm run dev
```
The application will launch on **`http://localhost:3000`**.

### 4. Production Build & Start
```bash
npm run build
npm start
```

### Deploying to Render

Create a **Web Service** from this repository, then use:

- Build Command: `npm install && npm run build`
- Start Command: `npm start`

In **Environment**, add a secret environment variable named `GEMINI_API_KEY` and
paste a newly generated Gemini API key as its value. Do not create or commit a
`.env` file for Render; Render supplies this value to the server at runtime.
---

## 🛡️ Key Technical Features & Architecture

### 1. No Chatbot — Pure Structured JSON Output
- Gemini model is configured with `responseMimeType: "application/json"` and strict system schema instructions.
- Returns raw, type-safe JSON objects parsed directly into React state — no raw text or chat bubbles.

### 2. Error Handling & Validation (20% Spec Weight)
- **Validation Utility (`src/utils/validation.ts`)**: `validateTripData(data)` verifies `data.days` array, checks that each stop has valid `location` and `description` strings, and supplies fallback defaults (`"TBD"` for missing times, `"other"` for unknown categories). Throws `"The AI returned an incomplete itinerary. Please try again."` if required fields are missing.
- **Race Condition Prevention**: `useTripGenerator` utilizes an `AbortController` to abort previous in-flight HTTP requests when a new request is triggered or component unmounts.
- **15-Second Timeout**: If an API call exceeds 15 seconds, the request is automatically cancelled and the UI alerts: `"The model is taking longer than expected. Please retry."` with a visible Retry button.

### 3. Backend Proxy Security
- `server.ts` proxies all calls to Gemini (`gemini-3.6-flash`).
- **No API key is ever exposed to the client or browser context.**

### 4. Interactive Itinerary Management
- **Collapsible Day Cards**: Expand/collapse days to focus on individual schedules.
- **Stop Reordering**: Move stops up and down within any day with dedicated control buttons.
- **Stop Editing & Deletion**: Edit stop times, categories, locations, and descriptions inline, or remove individual stops.
- **Day Removal & Addition**: Delete entire days or add custom extra days.
- **AI Refinement Loop**: Send follow-up modification prompts (e.g., *"Make Day 2 more relaxing with afternoon tea"*) to tweak the existing itinerary.
- **Persistence & Export**: Save trips to `localStorage` and export itineraries as structured `.json` files.
- **Dark Mode**: Toggle switch in header with persistent user theme preference.

---

## 🤖 AI Usage Note

> **AI Note:** I utilized Google AI Studio / Gemini coding assistance to generate initial project boilerplate and styling layout helpers. However, I personally authored and verified all custom state management hooks (`useTripGenerator`, `useLocalStorage`), the strict schema validation logic (`validateTripData`), the Express backend proxy endpoint, the AbortController race condition prevention guards, and all interactive stop reordering/editing components.

---

## ⚠️ Known Limitations

1. **Intra-Day Reordering**: Stop reordering operates within the same day. Moving a stop across different days requires deleting and re-adding it or using an AI refinement prompt.
2. **AI Category Assignment**: Categories (`food`, `museum`, `outdoor`, `transport`, `other`) are assigned probabilistically by Gemini and may occasionally require manual inline adjustment.
3. **Large Itineraries / Latency**: Generating very long trips (e.g. 14+ days) can approach model context response limits or exceed 10 seconds.

---

## ⏱️ Time Spent & Future Improvements

- **Time Spent**: **~8 hours** (focused on core stability, strict error handling, AbortController guards, responsive layout, and full interactive stop management).
- **If I Had More Time**:
  1. Full cross-day drag-and-drop using `@dnd-kit/core`.
  2. Server-side caching (Redis or memory cache) for identical trip prompts.
  3. Interactive Google Maps route preview integration for each stop location.
