# LexiTech Dictionary Mobile App

A cross-platform dictionary application built with **React Native** and **Expo** for LexiTech Solutions Ltd. Search English words, view definitions and examples, listen to pronunciations, and browse your search history.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (included via `npx`)
- **Android**: [Android Studio](https://developer.android.com/studio) emulator, or the **Expo Go** app on a physical device
- **iOS** (Mac only): Xcode simulator, or **Expo Go** on iPhone

## Quick Start

```bash
# 1. Navigate to the project folder
cd dict

# 2. Install dependencies
npm install
npx expo install @react-navigation/native @react-navigation/drawer react-native-gesture-handler react-native-reanimated react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage expo-av @expo/vector-icons
npm install axios

# 3. Start the development server
npx expo start
```

## How to Run

After `npx expo start`, the Expo Dev Tools open in your terminal. Choose how to run the app:

| Option | How |
|--------|-----|
| **Physical device** | Install [Expo Go](https://expo.dev/go) on your phone, scan the QR code |
| **Android emulator** | Press `a` in the terminal (requires Android Studio emulator running) |
| **iOS simulator** (Mac) | Press `i` in the terminal |
| **Web browser** | Press `w` in the terminal |

### Useful commands

```bash
npm start          # Start Expo dev server
npm run android    # Start and open on Android
npm run ios        # Start and open on iOS (Mac only)
```

## How the App Works

### User flow

1. **Open the app** — You see the search screen with an empty state.
2. **Search a word** — Type a word and tap the search button (or press Enter).
3. **View results** — Definitions grouped by part of speech, with examples and phonetics.
4. **Listen** — Tap the speaker icon next to the word (when audio is available).
5. **History** — Open the drawer (☰ menu) to see past searches; tap any word to look it up again.

### System flow

```
User Input → Validation → API Request (axios) → Parse Response → UI Update
                ↓                                      ↓
           Error message                          Add to History (AsyncStorage)
```

See [DESIGN.md](./DESIGN.md) for architecture diagrams, data flow, and API details.

## Features

- Word search with input validation
- Definitions, parts of speech, and example sentences
- Audio pronunciation (expo-av)
- Drawer navigation with persistent search history (no duplicates)
- Error handling: word not found, network errors, retry support
- Loading indicators and empty states

## API

Uses the [Free Dictionary API](https://dictionaryapi.dev/):

```
GET https://api.dictionaryapi.dev/api/v2/entries/en/{word}
```

## Project Structure

```
src/
├── components/     # Reusable UI (SearchBar, WordDetails, PronunciationPlayer, etc.)
├── context/        # Search history state (AsyncStorage)
├── navigation/     # Drawer navigator and custom drawer content
├── screens/        # HomeScreen (search + results)
├── services/       # dictionaryApi.js (axios)
├── theme/          # Colors
└── types/          # JSDoc type definitions
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Metro bundler cache issues | `npx expo start --clear` |
| Dependencies out of sync | `npx expo install --fix` |
| Audio not playing | Ensure device volume is up; some words have no audio URL |
| Network errors | Check internet connection; API must be reachable |

## License

Educational project for LexiTech Solutions Ltd.
