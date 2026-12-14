# AI Usage Log — SmartBite Scanner

**Course:** Mobile App Development 2 (TAMK)  
**Author:** Long Nguyen  
**Date:** December 2026  
**AI Tool Used:** Gemini (Google)

## Summary of AI Assistance

AI assistance was used as a development collaborator for project architecture, boilerplate generation, troubleshooting Android camera layout behavior, and drafting documentation. All generated code and configurations were reviewed, integrated, and verified on a physical Android device via Expo Go.

## Detailed Log

1. **Project Architecture & State Management**
   - **Task:** Structuring the application (`screens/`, `store/`) and configuring Zustand with `AsyncStorage` persistence.
   - **AI Contribution:** Recommended using Zustand's `persist` middleware paired with `createJSONStorage(() => AsyncStorage)` and `partialize` to persist only the `savedFoods` array while preventing duplicate entries by barcode.
   - **Verification:** Saved multiple products, force-closed Expo Go completely on Android, and reopened the app to confirm the saved list persisted accurately.

2. **Open Food Facts API Integration & Dietary Badge Logic**
   - **Task:** Parsing per-100g macronutrient values from `https://world.openfoodfacts.org/api/v2/product/{barcode}.json` and computing nutritional tags.
   - **AI Contribution:** Structured fallback handling for missing nutrient fields (`energy-kcal_100g` vs. kilojoule conversion from `energy_100g`) and threshold rules for dietary badges (`High Protein >= 10g`, `Low Sugar <= 5g`, `High Sugar > 15g`, `Low Calorie <= 100kcal`, `High Calorie >= 400kcal`).
   - **Verification:** Tested and verified outputs against real grocery barcodes in Finland (`6413600382973` ED Hydrated Tropical, `6408430000104` Valio Rasvaton Maito, `3017620422003` Nutella, and `7394376616228` Oatly Barista).

3. **Android Camera Viewfinder Troubleshooting**
   - **Task:** Resolving a layout issue where `CameraView` inside a `ScrollView` rendered at half height or turned black when using `StyleSheet.absoluteFillObject` on Android.
   - **AI Contribution:** Identified that `CameraView` on Android requires explicit numeric dimensions (`height: 260`) inside a scrollable container and suggested using `useIsFocused()` from `@react-navigation/native` to mount and unmount the camera cleanly across screen transitions.
   - **Verification:** Reloaded the app on Android via Expo Go and confirmed full-frame camera preview and live barcode scanning worked reliably.

4. **Documentation & Presentation Layout**
   - **Task:** Organizing the 1-page presentation PDF, `README.md`, and final project report.
   - **AI Contribution:** Assisted in structuring clear English technical documentation aligned with the course rubric.
   - **Verification:** Reviewed all technical descriptions, file paths, and test scenarios against the final repository state.