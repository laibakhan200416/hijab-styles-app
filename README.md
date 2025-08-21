
# Hijab Gallery (React + Firebase)

## Quick Start
```bash
npm install
npm run dev
```

### 1) Fill .env
Copy your Firebase Web SDK config into `.env` fields. Optional: Cloudinary vars for image upload.

### 2) Firestore Setup
Create collection `hijabStyles` and add at least 2 documents with fields:
- name (string)
- image (string URL)
- description (string)
- createdAt (timestamp)

### 3) Auth
Enable Email/Password in Firebase Authentication.

### Optional: Cloud Functions
If you want auto `avgRating` and `reviewCount`, add Firebase Functions from the canvas doc, or compute on client.

Enjoy! 🎉
"# hijab-styles-app" 
