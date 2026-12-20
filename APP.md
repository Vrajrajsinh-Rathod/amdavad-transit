# Amdavad Transit as an app

## Option A: install it right now (no build)
Open https://vrajrajsinh-rathod.github.io/amdavad-transit/ on your phone.
- Android (Chrome): tap the **Install app** button in the app, or menu (three dots) -> Install app / Add to Home screen.
- iPhone (Safari): tap Share -> **Add to Home Screen**.
It then opens full screen like an app, has its own icon, and the app shell works offline (maps and live search need internet).

## Option B: a real Android .apk
The workflow in `.github/workflows/android-apk.yml` wraps the same web app with Capacitor and builds `app-debug.apk`.
1. GitHub repo -> **Actions** tab -> "Build Android app (APK)" -> **Run workflow** (it also runs on every push to main).
2. When it turns green, open the run and download the **amdavad-transit-apk** artifact (a zip containing app-debug.apk).
3. Send app-debug.apk to your phone and open it (allow "install unknown apps" once).

Google Play needs a signed release build and a Play developer account (one-time US$25). iPhone App Store needs a Mac with Xcode and an Apple developer account (US$99/year).
