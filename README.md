# Multi-Step Profile Form (React Native + TypeScript + Redux)

This project is a 3-step user profile creation flow built with **React Native**, **Redux Toolkit**, **TypeScript**, and **React Navigation**. It allows users to create, edit, and delete profiles. Each profile is saved to Redux state (no backend required).

---

##  Features

| Screen                | Description                                               |
| --------------------- | --------------------------------------------------------- |
| Home                  | View saved profiles, Edit/Delete profile, Add new profile |
| Step 1 – Basic Info   | Enter Full Name, Email, Age                               |
| Step 2 – Address Info | Enter City, State, Country                                |
| Step 3 – Summary      | Review all info, Edit, Submit                             |

---

##  Tech Stack

* React Native (Functional Components)
* TypeScript
* Redux Toolkit
* React Navigation (Native Stack)
* Local Redux state (No backend)

---

##  Folder Structure

```
project-root/
│
├── App.tsx
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── Step1Screen.tsx
│   │   ├── Step2Screen.tsx
│   │   └── Step3SummaryScreen.tsx
│   ├── components/
│   │   └── InputField.tsx
│   ├── redux/
│   │   ├── profileSlice.ts
│   │   └── store.ts
│   └── types/
│       └── types.ts
└── navigation/
    └── AppNavigator.tsx
```

---

##  Requirements Met

✔ Multi-step form navigation
✔ Edit + Delete profiles
✔ Data stored in Redux (draft + saved list)
✔ TypeScript interfaces used
✔ Clean and maintainable architecture

---

##  Setup Instructions

### 1. Clone the Repository

```
git clone <repo-url>
cd project-folder
```

### 2. Install Dependencies

```
npm install
# or
yarn install
```

### 3. Start the App (Expo)

```
npx expo start
```

Scan the QR code using Expo Go.

---

##  Testing Flow

1. Open app → Home Screen.
2. Tap **+ Add Profile**.
3. Fill Step 1 → Click **Next**.
4. Fill Step 2 → Click **Next**.
5. Review in Step 3 → Click **Submit**.
6. Return to Home → Profile is listed.
7. Tap **Edit** to modify, **Delete** to remove.

---

##  Bonus (Optional)

To enable AsyncStorage persistence:

```
npm install @react-native-async-storage/async-storage
```

Then wrap reducer with `persistReducer`.

---

##  Author

**Prateek Sharma**

