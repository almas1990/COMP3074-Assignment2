# COMP3074 Assignment 2 — React Native Pay Calculator

React Native (Expo) application with a Main screen, About screen, and navigation drawer.

## Requirements
- Node.js and npm
- Android Studio with an Android Emulator configured

## Run
```bash
npm install
npx expo start --android
```
If the emulator is not running, launch it from Android Studio Device Manager first.

## Calculation rules
- Up to 40 hours: `pay = hours * hourlyRate`, overtime = 0.
- Above 40 hours: `pay = 40 * hourlyRate`, `overtimePay = (hours - 40) * hourlyRate * 1.5`.
- `totalPay = pay + overtimePay`.
- `tax = pay * taxRate` (per assignment instructions, not totalPay).
- Tax rate is entered as a decimal (0.20 = 20%).

## Emulator test examples
| Hours | Rate | Tax rate | Pay | Overtime | Total | Tax |
|---|---|---|---|---|---|---|
| 35 | 20 | 0.20 | 700.00 | 0.00 | 700.00 | 140.00 |
| 45 | 20 | 0.20 | 800.00 | 150.00 | 950.00 | 160.00 |

## Submission checklist
- [ ] Run and test on Android Emulator.
- [ ] Record a video demonstrating both calculations and drawer navigation to About and back.
- [ ] Push complete source to GitHub; verify repository link works.
- [ ] Complete truthful AI Usage Declaration and save as `aud.pdf`.

Student details are set at the top of `App.js`; update them if necessary.
