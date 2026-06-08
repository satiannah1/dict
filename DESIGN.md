# LexiTech Dictionary App — System Design

## 1. Overview

Cross-platform mobile dictionary built with **React Native** and **Expo**. The app consumes the [Free Dictionary API](https://dictionaryapi.dev/) to provide word definitions, phonetics, examples, and audio pronunciations on Android and iOS.

---

## 2. Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Presentation Layer                    │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │  SearchBar   │  │ WordDetails  │  │ CustomDrawerContent│  │
│  │ LoadingIndicator │ ErrorMessage │ PronunciationPlayer│  │
│  └──────────────┘  └──────────────┘  └───────────────────┘  │
│                          HomeScreen                          │
└────────────────────────────┬────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────┐
│                     Navigation Layer                         │
│              React Navigation (Drawer Navigator)             │
└────────────────────────────┬────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────┐
│                      State / Context                       │
│           SearchHistoryContext (AsyncStorage)                │
└────────────────────────────┬────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────┐
│                      Service Layer                         │
│              dictionaryApi.js (axios HTTP client)          │
└────────────────────────────┬────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────┐
│                    External API                            │
│     https://api.dictionaryapi.dev/api/v2/entries/en/{word} │
└─────────────────────────────────────────────────────────────┘
```

### Layer responsibilities

| Layer | Responsibility |
|-------|----------------|
| **Presentation** | UI components, user input, loading/error states |
| **Navigation** | Drawer menu, screen routing, history item selection |
| **State** | Search history persistence (no duplicates, max 50 items) |
| **Service** | API calls, input validation, error normalization |
| **External API** | Word definitions, phonetics, audio URLs |

---

## 3. Data Flow Diagram

```
User enters word
       │
       ▼
┌──────────────┐     empty?     ┌─────────────────┐
│ Validate     │───────────────►│ Show validation │
│ input        │                │ error message   │
└──────┬───────┘                └─────────────────┘
       │ valid
       ▼
┌──────────────┐
│ Show loading │
│ indicator    │
└──────┬───────┘
       │
       ▼
┌──────────────┐   GET request   ┌──────────────────┐
│ axios GET    │────────────────►│ Free Dictionary  │
│ /entries/en/ │◄────────────────│ API              │
└──────┬───────┘   JSON response └──────────────────┘
       │
       ├── 200 OK ──────► Parse JSON ──► Display WordDetails
       │                      │
       │                      └──► Add word to search history
       │
       ├── 404 ──────────► "Word not found" + Retry button
       │
       ├── Network error ► "Connection error" + Retry button
       │
       └── Other error ──► Generic error + Retry button

User taps history item in drawer
       │
       ▼
Navigate to Home with searchWord param
       │
       ▼
Trigger same search flow as above
```

---

## 4. API Endpoints

This app is a **client-only** application. It consumes one external endpoint:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `https://api.dictionaryapi.dev/api/v2/entries/en/{word}` | Fetch definitions for an English word |

### Response structure (simplified)

```json
[
  {
    "word": "hello",
    "phonetics": [
      { "text": "/həˈləʊ/", "audio": "https://...mp3" }
    ],
    "meanings": [
      {
        "partOfSpeech": "noun",
        "definitions": [
          {
            "definition": "...",
            "example": "...",
            "synonyms": [],
            "antonyms": []
          }
        ]
      }
    ]
  }
]
```

### Error responses

| Status | Meaning | App behavior |
|--------|---------|--------------|
| `404` | Word not found | Show friendly "Word not found" message |
| Network failure | No connectivity | Show connection error with retry |
| Invalid JSON | Malformed response | Show data error message |

---

## 5. Screens & Pages

| Screen | Route | Purpose |
|--------|-------|---------|
| **Home / Search** | `Home` (main drawer screen) | Search input, results, loading, errors |
| **Drawer Menu** | Slide-in panel | Search history, clear history, branding |

There is a single main screen; word details render inline below the search bar (no separate detail screen needed).

---

## 6. Feature Mapping (Activities)

| Activity | Implementation |
|----------|----------------|
| **Activity 1** — Search & API | `SearchBar.js`, `dictionaryApi.js`, `HomeScreen.js` |
| **Activity 2** — Word details | `WordDetails.js` |
| **Activity 3** — Audio | `PronunciationPlayer.js` (expo-av, play/pause/stop) |
| **Activity 4** — Drawer & history | `AppNavigator.js`, `CustomDrawerContent.js`, `SearchHistoryContext.js` |
| **Activity 5** — Error handling | `ErrorMessage.js`, `dictionaryApi.js` error types |

---

## 7. Folder Structure

```
dict/
├── App.js                          # Root: providers + navigation
├── babel.config.js
├── app.json
├── DESIGN.md                       # This document
├── README.md                       # Setup & run instructions
└── src/
    ├── components/
    │   ├── PronunciationPlayer.js
    │   ├── ErrorMessage.js
    │   ├── LoadingIndicator.js
    │   ├── SearchBar.js
    │   └── WordDetails.js
    ├── context/
    │   └── SearchHistoryContext.js
    ├── navigation/
    │   ├── AppNavigator.js
    │   └── CustomDrawerContent.js
    ├── screens/
    │   └── HomeScreen.js
    ├── services/
    │   └── dictionaryApi.js
    ├── theme/
    │   └── colors.js
    └── types/
        └── dictionary.js
```

---

## 8. Technology Stack

| Technology | Purpose |
|------------|---------|
| React Native + Expo | Cross-platform mobile framework |
| Expo CLI | Development, testing, and builds |
| axios | HTTP client for API requests |
| React Navigation (Drawer) | Drawer navigation |
| expo-av | Audio pronunciation playback |
| AsyncStorage | Persistent search history |
| @expo/vector-icons | UI icons |
