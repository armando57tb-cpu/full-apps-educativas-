# Empaquetar **Yachay & Raíces** en `.apk` usando **VS Code**

El proyecto ya queda configurado con **Capacitor 8** (`capacitor.config.ts`), puente nativo de **Google AdMob** (`@capacitor-community/admob` en `src/utils/nativeAdMob.ts`) y resolución automática del backend en la nube (`src/utils/apiBase.ts`) para que Gemini IA y el buscador académico funcionen dentro del celular.

---

## Opción A — Sin instalar Android Studio ni Java en tu PC (Vía GitHub desde VS Code)

1. Abre la carpeta del proyecto en **VS Code** y sube el código a un repositorio de **GitHub** (`Source Control` → `Publish to GitHub`).
2. Entra a tu repositorio en GitHub → pestaña **Actions** → selecciona **"Compilar APK Android (Capacitor + AdMob)"**.
3. Al finalizar (~3 min), descarga **`yachay-y-raices-debug-apk`** (`app-debug.apk`) e instálalo directamente en tu teléfono Android.

> Por defecto usa los **IDs oficiales de prueba de Google AdMob**. Cuando publiques en Play Store, agrega tu App ID real (`ca-app-pub-...~...`) y Unit IDs en **GitHub → Settings → Variables → Actions**:
> - `VITE_ADMOB_APP_ID`
> - `VITE_ADMOB_BANNER_UNIT_ID`
> - `VITE_ADMOB_INTERSTITIAL_UNIT_ID`
> - `VITE_ADMOB_REWARDED_UNIT_ID`

---

## Opción B — Compilar el `.apk` directo en la Terminal de VS Code (Local)

Requisitos en tu PC: **Node.js 20+**, **Java JDK 21** y **Android SDK** (`ANDROID_HOME` configurado).

1. Abre la terminal integrada de **VS Code** (`Ctrl + ñ` o `Ctrl + \` `) y ejecuta:
   ```bash
   npm install
   npm run apk:prepare
   ```
2. Abre `android/app/src/main/AndroidManifest.xml` y dentro de `<application ...>` agrega tu **App ID de Google AdMob** (o el de prueba oficial mientras desarrollas):
   ```xml
   <meta-data
       android:name="com.google.android.gms.ads.APPLICATION_ID"
       android:value="ca-app-pub-3940256099942544~3347511713" />
   ```
3. Compila el `.apk` desde la misma terminal de VS Code:
   ```bash
   npm run apk:debug
   ```
4. Tu archivo `.apk` listo para instalar en Android quedará generado en:
   `android/app/build/outputs/apk/debug/app-debug.apk`
