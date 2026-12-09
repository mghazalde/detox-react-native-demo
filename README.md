# Detox React Native demo

[![Detox Android tests](https://github.com/mghazalde/detox-react-native-demo/actions/workflows/detox.yml/badge.svg)](https://github.com/mghazalde/detox-react-native-demo/actions/workflows/detox.yml)

Gray-box end-to-end testing with [Detox](https://wix.github.io/Detox/) (JavaScript and Jest) for a small **React Native** shop app that I wrote for this repo (`App.tsx`). The tests run on an Android emulator in GitHub Actions on every push.

Author: Mohamed Ghazal, Senior QA / Test Automation Lead.

## What is tested

The app has a login screen, a catalog, a cart and a checkout. Test data is fake: user `demo@example.com`, password `Secret123`.

| ID | Test | What it checks |
| --- | --- | --- |
| TC01 | login screen shows all controls | Username, password and login button are visible |
| TC02 | empty username shows an error | "Username is required" |
| TC03 | empty password shows an error | "Password is required" |
| TC04 | wrong password shows an error | "Invalid credentials" |
| TC05 | valid login shows the catalog | Catalog title and products are visible |
| TC06 | adding products updates the cart count | Cart goes from 0 to 2 |
| TC07 | cart shows items and total | Both items listed, "Total: $39.98" |
| TC08 | checkout confirms the order and empties the cart | Confirmation shown, cart back to 0 |
| TC09 | logout returns to the login screen | Login button visible again |

Tests are in `e2e/app.test.js`. Elements are found by `testID`.

## Project layout

```
App.tsx              the React Native app under test
e2e/                 Detox tests and Jest config
.detoxrc.js          Detox configuration (Android emulator, release build)
android/             native Android project (Detox instrumentation test in app/src/androidTest)
.github/workflows/   GitHub Actions workflow
```

## Run it locally

Prerequisites: Node.js 22+, JDK 17, Android SDK with an emulator named `Pixel_API_33` (or edit `avdName` in `.detoxrc.js`).

```bash
# 1. Install dependencies
npm ci

# 2. Build the app and the Detox test APK (release build, JS bundled in the app)
npm run e2e:build

# 3. Start the emulator, then run the tests
emulator -avd Pixel_API_33 &
npm run e2e:test
```

## iOS

Detox can also drive iOS, but that needs a Mac with Xcode. This repo covers Android only. See the XCUITest demo for an iOS project that runs on a Mac runner in CI.

## CI

`.github/workflows/detox.yml` runs on `ubuntu-latest` with KVM: builds the release and test APKs, starts an API 33 emulator and runs `detox test`. Detox artifacts are uploaded on every run.

## Notes

- The release build allows cleartext traffic to `localhost` (`network_security_config.xml`) so the test client can talk to the Detox server. Do not ship that in a production app.
- Tests start the app fresh before each case (`launchApp({ newInstance: true })`).

## License

MIT, see `LICENSE`. All app code and tests in this repo were written by me. React Native and Detox have their own licenses.
