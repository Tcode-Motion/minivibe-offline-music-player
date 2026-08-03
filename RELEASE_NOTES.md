# MiniVibe Music (Aurora Music Player) v1.0.1 Release

## 🚀 Overview

**MiniVibe Music** is a high-performance, offline-first Local Music Workstation built with Jetpack Compose Material3, Media3 ExoPlayer, and a custom hardware-independent 10-band Biquad IIR DSP audio processor.

---

## 📦 Release Artifacts

- **Release APK**: [MiniVibe-Music-v1.0.1-release.apk](MiniVibe-Music-v1.0.1-release.apk)
- **Google Play App Bundle**: [MiniVibe-Music-v1.0.1-release.aab](MiniVibe-Music-v1.0.1-release.aab)

---

## 🔥 Key Improvements in v1.0.1

- **Lyrics Engine Fix & Moshi ProGuard Rules**: Fixed Retrofit/Moshi JSON deserialization issues caused by R8 obfuscation by adding `@Keep` and `@field:Json` annotations.
- **Interactive Lyrics Search Modal**: Upgraded lyrics search dialog to query online LRCLIB database live and present a scrollable list of matching tracks with Track Name, Artist, Album, Duration, and Synced/Plain badges.
- **Automatic Matching Fallback**: Improved title cleaning and fallback matching algorithm to fetch lyrics automatically based on track title and duration similarity.
- **Custom Software DSP Engine**: 10-band Biquad IIR EQ, dynamic bass boost, voice dialogue enhancer, Schroeder reverb, stereo widening, and lookahead peak limiter (-1.0 dBFS ceiling).
- **Dual ExoPlayer Architecture**: True gapless playback and customizable crossfade durations (1s–10s).
- **100% Offline Core**: Local MediaStore indexing, Room SQLite database (`app_database`), local `.lrc` lyrics parsing, and local SAF JSON backup/restore.

---

## 🔑 Build Information

- **Package Name**: `com.minivibe.music`
- **Version Code**: `2`
- **Version Name**: `1.0.1`
- **Compile SDK**: `35`
- **Target SDK**: `35`
- **Min SDK**: `24`
