# SmartBite Scanner

A cross-platform mobile application built with **React Native (Expo)** that helps fitness enthusiasts, gym-goers, and health-conscious shoppers evaluate packaged grocery nutrition in seconds by scanning product barcodes.

## Screenshots

<table>
  <tr>
    <td align="center"><strong>1. Barcode Scanner</strong></td>
    <td align="center"><strong>2. Nutrition Details</strong></td>
    <td align="center"><strong>3. Saved "Safe Foods"</strong></td>
  </tr>
  <tr>
    <td><img src="./Screenshots/scanner.jpeg" alt="Barcode Scanner Screen" width="250"/></td>
    <td><img src="./Screenshots/details.jpeg" alt="Nutrition Info Screen" width="250"/></td>
    <td><img src="./Screenshots/saved.jpeg" alt="Saved Safe Foods Screen" width="250"/></td>
  </tr>
</table>

## Key Features

- **Real-Time Barcode Scanning & Manual Lookup:** Scans EAN-13, EAN-8, UPC-A, UPC-E, and Code-128 barcodes using the device camera (`expo-camera`) or accepts manual barcode input to query live product records.
- **Automated Dietary Badges:** Evaluates calories, protein, carbohydrates, and sugars per 100g to display color-coded nutritional tags (`High Protein`, `Low Sugar`, `Low Calorie`, `High Sugar`, `High Calorie`).
- **Offline "Safe Foods" List:** Bookmarks approved products locally using **Zustand** with **AsyncStorage** persistence so users can access their saved list offline across app restarts.

## Tech Stack

- **Framework:** React Native with Expo (SDK 58, ~58.1.4)
- **Target Platform:** Android (tested on physical Android device via Expo Go)
- **Navigation:** React Navigation (`@react-navigation/native-stack`)
- **State Management & Persistence:** Zustand + `@react-native-async-storage/async-storage`
- **Hardware & Permissions:** `expo-camera` (`CameraView` & `useCameraPermissions`)
- **External Data Source:** Open Food Facts REST API v2 (`https://world.openfoodfacts.org/api/v2/product/{barcode}.json`)

## Prerequisites & Tools

- **Node.js:** Tested on v26.13.0
- **Package Manager:** npm
- **Mobile Runtime:** Expo Go app on Android (or Android Studio Emulator)

## Environment Variables & API Configuration

No API keys, secrets, or `.env` files are required to run this application. SmartBite Scanner connects directly to the public, open-source **Open Food Facts API v2** using a standard HTTP `GET` request with a custom `User-Agent` header (`SmartBiteScanner - Android - Version 1.0`).

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/NgThLongver1/smartbite-scanner.git](https://github.com/NgThLongver1/smartbite-scanner.git)
   cd smartbite-scanner
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

4. **Run on device:**
   - Scan the QR code displayed in the terminal using **Expo Go** on Android.
   - Grant camera permission when prompted, or use the manual input field / quick test barcode chips (`Valio Skim Milk`, `Nutella`, `Oat Drink`) to test immediately.

## Project Structure

```text
smartbite-scanner/
├── App.js                        # Root Stack Navigator setup
├── screens/
│   ├── ScannerScreen.js          # Camera barcode scanner, manual search & API fetch
│   ├── ProductDetailsScreen.js   # Nutritional breakdown (per 100g), badges & save action
│   └── SavedFoodsScreen.js       # Persistent offline list of saved products
├── store/
│   └── useFoodStore.js           # Zustand store with AsyncStorage persist middleware
├── Screenshots/                  # App screenshots and 1-page overview PDF
├── app.json                      # Expo application configuration
├── package.json                  # Project dependencies and scripts
├── README.md                     # Setup instructions and project overview
└── AI_LOG.md                     # Log of AI-assisted development and verification
```

## Known Limitations

- **Community Database Coverage:** Because Open Food Facts relies on crowdsourced entries, some regional products return accurate nutritional values without a front product image, or may occasionally miss certain macronutrient fields (handled gracefully with `N/A` fallbacks).
- **Immediate Navigation on Scan:** Once a valid barcode is detected by the camera, the app immediately fetches data and navigates to the details screen; a short cooldown timer prevents duplicate requests.

## AI Usage Log

Details of AI-assisted architecture, troubleshooting, and verification steps are documented in [`AI_LOG.md`](./AI_LOG.md).
