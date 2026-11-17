# MiniVibe Music (Aurora Music Player) v1.0.7 Release

## 🚀 Overview
**MiniVibe Music** is a high-performance, offline-first Local Music Workstation built with Jetpack Compose Material3, Media3 ExoPlayer, and a custom hardware-independent 10-band Biquad IIR DSP audio processor.

---

## 📦 Release Artifacts
- **Google Play App Bundle**: `MiniVibe-Music-v1.0.7-release.aab`
- **Release APK**: `MiniVibe-Music-v1.0.7-release.apk`

---

## 🔥 What's New in v1.0.7 (Version Code 9)

### 1. Google Play In-App Review API Integration
- Added native Google Play In-App Review flow (`com.google.android.play:review`).
- Triggered non-intrusively only after positive milestones:
  - When a playlist or queue playback session completes naturally.
  - After the 10th song in a session finishes.
- Never interrupts at app startup or mid-song.
- Enforces a 30-day cooldown period stored locally.
- Fully offline-safe: fails silently with zero user disruption if offline or unavailable.

### 2. Android 15 Edge-to-Edge Migration
- Fully updated to current `WindowInsets` APIs across all app activities (`MainActivity`, `SafeModeActivity`, and `PlaylistWidgetConfigActivity`).
- Removed deprecated `statusBarColor` and `navigationBarColor` calls.
- Smooth drawing under status bars, navigation bars, and display cutouts with proper `statusBarsPadding()` and `navigationBarsPadding()`.

### 3. Bitmap & Asset Optimization (~952 KB Saved)
- Converted all 22 heavy raster PNG images to optimized high-fidelity WebP format (Q95, method 6).
- `ic_fallback_logo.png` trimmed from 99.5 KB to 16.6 KB (83% size reduction).
- `ic_launcher_playstore.png` trimmed from 328.8 KB to 45.0 KB (86% size reduction).
- Mipmap launcher icons converted to WebP across all density buckets (mdpi through xxxhdpi).
- Total raster asset payload reduced by 78.5% without any loss of visual quality.

### 4. R8 Full Mode Hardening
- Enabled R8 Full Mode (`android.enableR8.fullMode=true`).
- Enhanced ProGuard rules for Google Play Review, Google Mobile Ads (AdMob), and Firebase.
- Hardened reflection, enum, serialization, and native JNI bindings for audio DSP engines.

### 5. KinotiX Live Wallpaper Cross-Promotion
- Added a styled showcase card in Settings: *"More from Tanmoy: KinotiX, live wallpapers that move with your touch"*.
- Links directly to the KinotiX app on Google Play (`com.tanmoy.kinotix`) with graceful web fallback.

---

## 🔑 Build Information
- **Package Name**: `com.minivibe.music`
- **Version Code**: `9`
- **Version Name**: `1.0.7`
- **Compile SDK**: `36`
- **Target SDK**: `36`
- **Min SDK**: `24`
- **Offline Capable**: Yes (100% core playback and library features work completely offline)
- **Permissions Added**: None (0 new permissions)
