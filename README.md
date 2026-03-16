# Sukoon Circle | Cultural Community Platform

Sukoon Circle is a modern cultural movement reimagining how people gather, connect, and live consciously. This platform serves as a digital sanctuary for our community.

## Technology Stack
- **Frontend**: React + Vite
- **Styling**: Tailwind CSS (Editorial Magazine Aesthetic)
- **Animations**: Framer Motion
- **Backend**: Firebase (Auth + Firestore)
- **Deployment**: Optimized for Netlify

## Setup Instructions

### 1. Local Development
```bash
# Clone the repository
git clone <your-repo-url>
cd sukooncircle

# Install dependencies
npm install

# Run development server
npm run dev
```

### 2. Firebase Configuration
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
2. Enable **Email/Password** Authentication.
3. Create a **Cloud Firestore** database.
4. Copy your Firebase config and create a `.env` file from `.env.example`:
   ```bash
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

### 3. Setting Up the First Admin
1. Go to Firebase Console > Firestore > Create Collection `users`.
2. Create a document with ID as your **email address** (e.g., `admin@sukooncircle.com`).
3. Add a field: `role` (string) with value `admin`.
4. Go to Authentication and create a new user with that same email and a password.

### 4. Firestore Security Rules
Copy the contents of `firestore.rules` into the Rules tab of your Firestore dashboard.

### 5. Deployment (Netlify)
1. Push your code to GitHub/GitLab.
2. Link your repository to Netlify.
3. Configure **Build settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Add your `.env` variables in Netlify's **Environment Variables** settings.

## Features
- **Public Site**: Hero, Philosophy, Experiences, Event Calendar, Join Form, Collaborate Form.
- **Admin Portal**: Secure Login, Dashboard stats, Full Event CRUD (Create, Edit, Delete).
- **Automation**: Automatic filtering of upcoming and past events based on system time.
- **Aesthetics**: Premium editorial magazine design with responsive glassmorphism and minimal animations.

## Performance
- Mobile First & Responsive.
- Image optimization & Lazy loading.
- Minimal external dependencies for fast bundle performance (<8MB dist).

---
*Sukoon Circle - Reimagining the Gather.*
