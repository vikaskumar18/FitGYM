# FitGYM

A full-featured cross-platform gym tracking app built with React Native + Expo.

## Features

| Tab | Description |
|-----|-------------|
| **Home** | Daily summary — calories, today's workout status, muscle gap warnings |
| **Workout** | Log workouts, track sets/reps/weight, exercise library with 150+ exercises |
| **Nutrition** | Macro & calorie tracking, water tracker, meal timing badges |
| **Progress** | Personal records, body measurements, weekly volume charts |
| **Split** | Follow structured training programs (PPL, Upper/Lower, Bro Split, etc.) or build your own |
| **Coach** | AI-powered chat, program generator, meal planner, weekly insights |
| **Settings** | Units, theme, profile, feature flags, AI provider keys |

## Tech Stack

- **React Native** + **Expo SDK 51** (iOS & Android)
- **TypeScript** — strict, zero errors
- **React Native Paper v5** — Material You (MD3) design
- **React Navigation v6** — bottom tabs + native stacks + modals
- **Zustand v4** + immer + AsyncStorage persistence
- **Victory Native** (react-native-skia) — charts
- **@gorhom/bottom-sheet** v4
- **date-fns** v3, **nanoid**, **zod**

## AI Coach

Supports 4 AI providers via your own API keys (stored securely on-device):

| Provider | Fast Model | Powerful Model |
|----------|-----------|----------------|
| Anthropic Claude | Haiku 4.5 | Sonnet 4.6 |
| Google Gemini | 2.0 Flash | 2.5 Pro |
| xAI Grok | Grok 3 Mini | Grok 3 |
| OpenAI | GPT-4o mini | GPT-4o |

API keys are stored in `expo-secure-store` — never in AsyncStorage or sent to any server.

## Getting Started

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# iOS simulator
npx expo run:ios

# Android emulator
npx expo run:android
```

## Project Structure

```
src/
├── constants/     theme.ts, spacing.ts
├── types/         TypeScript interfaces for all data models
├── data/          exerciseLibrary.ts (~150 exercises), splitTemplates.ts, aiProviders.ts
├── store/         Zustand stores (workout, nutrition, progress, settings, split, coach, schedule)
├── hooks/         Custom React hooks
├── navigation/    RootNavigator, MainNavigator, tab navigators
├── screens/       One folder per tab
├── components/    common/, workout/, nutrition/, progress/, split/, coach/
├── services/      AI providers, SecureStore key management
└── utils/         formatters, calculations, dateHelpers, unitConversion, validators
```

## Feature Flags

Most optional features can be toggled in **Settings → Features** without a rebuild:

- RPE/RIR tracking
- Supersets
- Micronutrient tracking
- Multi-AI provider
- Health platform export
- Workout scheduling & reminders
- …and 30+ more
