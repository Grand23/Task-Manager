# 📋 Task Manager App

A collaborative task and project management application built with **React** and **Firebase**. Create boards, invite team members, manage cards with drag-and-drop, and stay updated with real-time notifications — all in a polished Material UI interface with light/dark mode support.

---

## ✨ Features

- **🔐 Authentication**
  - Email/password registration and login
  - Google single sign-on (OAuth)
  - Protected routes that redirect unauthenticated users to the login page

- **📊 Boards**
  - Create and delete collaborative boards
  - Invite members by email
  - Boards initialize with default lists: **To Do**, **In Progress**, **Done**
  - Real-time updates across all connected users

- **🗂 Cards**
  - Add cards with title, description, deadline, and priority (Low / Medium / High)
  - Assign members to cards by email
  - Edit card details anytime
  - Overdue deadlines are highlighted with a red indicator

- **🎯 Drag & Drop**
  - Reorder cards within and between lists using `react-beautiful-dnd`
  - Card movements are persisted to Firestore in real time

- **🔔 Notifications**
  - In-app notification bell with unread count badge
  - Real-time notifications for card assignments and card moves
  - Mark individual or all notifications as read

- **🎨 Theming**
  - Light and dark mode toggle
  - Theme preference persisted to `localStorage`

- **⚡ Real-time sync** — All boards, cards, and notifications update live via Firestore listeners

---

## 🛠 Tech Stack

| Layer         | Technology                                                              |
| ------------- | ----------------------------------------------------------------------- |
| Framework     | [React](https://reactjs.org/) 18 (Create React App)                     |
| UI Library    | [Material UI (MUI)](https://mui.com/) 5                                 |
| Routing       | [React Router](https://reactrouter.com/) 6                              |
| Backend       | [Firebase](https://firebase.google.com/) 10                             |
| Auth          | Firebase Authentication (Email/Password + Google)                       |
| Database      | Cloud Firestore (real-time NoSQL database)                              |
| Storage       | Firebase Storage                                                        |
| Analytics     | Firebase Analytics                                                      |
| Drag & Drop   | [react-beautiful-dnd](https://github.com/atlassian/react-beautiful-dnd) |
| Notifications | [react-hot-toast](https://react-hot-toast.com/)                         |
| Dates         | [date-fns](https://date-fns.org/)                                       |

---

## 📁 Project Structure

```
Task-Manager-App/
├── public/
│   ├── index.html              # HTML entry point
│   └── manifest.json           # PWA metadata
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.js        # Login page (email/password + Google)
│   │   │   ├── Register.js     # Registration page
│   │   │   └── PrivateRoute.js # Route guard for authenticated users
│   │   ├── Boards/
│   │   │   ├── BoardList.js    # Grid of boards the user belongs to
│   │   │   ├── BoardCard.js    # Clickable board summary card
│   │   │   ├── BoardDetail.js  # Board view with drag-and-drop lists
│   │   │   └── CreateBoard.js  # Dialog to create a new board
│   │   ├── Cards/
│   │   │   ├── CardItem.js     # Draggable card in a list
│   │   │   ├── CardDetail.js   # View/edit card dialog
│   │   │   └── CreateCard.js   # Dialog to create a new card
│   │   ├── Layout/
│   │   │   ├── Navbar.js       # Top app bar with theme toggle & bell
│   │   │   ├── Sidebar.js      # Navigation sidebar
│   │   │   └── Layout.js       # Navbar + Sidebar wrapper
│   │   └── Notifications/
│   │       ├── NotificationBell.js  # Bell icon with unread badge
│   │       └── NotificationList.js  # Notifications dropdown panel
│   ├── contexts/
│   │   ├── AuthContext.js      # Authentication state & methods
│   │   ├── NotificationContext.js # Notifications state & methods
│   │   └── ThemeContext.js     # Light/dark theme state
│   ├── firebase/
│   │   └── config.js           # Firebase initialization & services
│   ├── hooks/
│   │   ├── useAuth.js          # Auth context hook
│   │   └── useFirestore.js     # Reusable Firestore CRUD hook
│   ├── utils/
│   │   └── helpers.js          # Shared date/validation/format utilities
│   ├── App.js                  # Root component (theme, router, providers)
│   ├── App.css                 # Global styles & animations
│   ├── Firestore.rules         # Firestore security rules
│   └── index.js                # React entry point
├── build/                      # Production build output
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- npm (comes with Node.js)
- A [Firebase](https://firebase.google.com/) project

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd Task-Manager-App
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project (or use an existing one).
   - Enable **Authentication** → **Sign-in method** → enable **Email/Password** and **Google**.
   - Create a **Cloud Firestore** database.
   - In **Project Settings** → **Your apps** → **Web app**, copy the Firebase config object.
   - Open `src/firebase/config.js` and replace the `firebaseConfig` values with your own:

     ```js
     const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_PROJECT.firebaseapp.com",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_PROJECT.appspot.com",
       messagingSenderId: "YOUR_SENDER_ID",
       appId: "YOUR_APP_ID",
       measurementId: "YOUR_MEASUREMENT_ID",
     };
     ```

4. **Deploy Firestore security rules** (recommended)
   - Use the rules provided in `src/Firestore.rules` to secure your database.
   - You can deploy them from the Firebase Console (**Firestore Database → Rules**) or with the Firebase CLI:

     ```bash
     firebase deploy --only firestore:rules
     ```

### Running the App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app in your browser. The page will reload when you make edits, and lint errors will show in the console.

---

## 📜 Available Scripts

In the project directory, you can run:

| Command         | Description                                                 |
| --------------- | ----------------------------------------------------------- |
| `npm start`     | Runs the app in development mode at `http://localhost:3000` |
| `npm test`      | Launches the test runner in interactive watch mode          |
| `npm run build` | Builds the app for production to the `build/` folder        |
| `npm run eject` | Removes the single build dependency (one-way, irreversible) |

> **Note on `eject`:** This is a Create React App feature. Once you `eject`, you can't go back. It's not required for normal use.

---

## 🗄 Firebase Data Model

The application uses three main Firestore collections:

### `boards`

| Field            | Type      | Description                                        |
| ---------------- | --------- | -------------------------------------------------- |
| `title`          | string    | Board name                                         |
| `description`    | string    | Board description                                  |
| `members`        | string[]  | Emails of invited members                          |
| `createdBy`      | string    | UID of the board creator                           |
| `createdByEmail` | string    | Email of the board creator                         |
| `lists`          | object    | Map of list objects containing `cardIds`           |
| `listOrder`      | string[]  | Ordered list IDs (e.g. To Do → In Progress → Done) |
| `createdAt`      | timestamp | Creation time                                      |
| `updatedAt`      | timestamp | Last update time                                   |

### `cards`

| Field            | Type      | Description                |
| ---------------- | --------- | -------------------------- |
| `title`          | string    | Card title                 |
| `description`    | string    | Card description           |
| `deadline`       | timestamp | Due date (null if none)    |
| `priority`       | string    | `Low` / `Medium` / `High`  |
| `assignedTo`     | string[]  | Emails of assigned members |
| `createdBy`      | string    | UID of the creator         |
| `createdByEmail` | string    | Email of the creator       |
| `boardId`        | string    | Parent board ID            |
| `listId`         | string    | Parent list ID             |
| `createdAt`      | timestamp | Creation time              |
| `updatedAt`      | timestamp | Last update time           |

### `notifications`

| Field       | Type      | Description                            |
| ----------- | --------- | -------------------------------------- |
| `userId`    | string    | Email of the notification recipient    |
| `type`      | string    | `card_assigned` or `card_moved`        |
| `message`   | string    | Notification message                   |
| `boardId`   | string    | Related board ID (optional)            |
| `cardId`    | string    | Related card ID (optional)             |
| `read`      | boolean   | Whether the notification has been read |
| `timestamp` | timestamp | When the notification was created      |

---

## 🔐 Security Rules

Firestore security rules are defined in `src/Firestore.rules` and enforce:

- **Boards** — readable by authenticated members/creators; only the creator can delete.
- **Cards** — readable/writable by any authenticated user.
- **Notifications** — readable/updatable/deletable only by the owning user.

> ⚠️ **Important:** The card rules in the sample file are broad (any authenticated user). For production, tighten them to restrict access to board members.

---

## 📦 Deployment

To create a production build:

```bash
npm run build
```

The output will be in the `build/` folder, ready to deploy to any static hosting service:

- **Firebase Hosting**

  ```bash
  npm install -g firebase-tools
  firebase login
  firebase init hosting
  firebase deploy --only hosting
  ```

- **Netlify / Vercel** — connect your repository and set the build command to `npm run build` with the output directory `build`.

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

---

## 📄 License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).
