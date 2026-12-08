# QR for Q — website starter

This project has a customer mobile page (`index.html`) and a staff computer dashboard (`staff.html`).
Both connect to the same Firebase Realtime Database and update live.

## Before uploading: connect Firebase (required)
1. Open https://console.firebase.google.com/ and create a project.
2. In Project settings, add a Web app. Copy its Firebase configuration into `firebase-config.js`.
3. In Build → Realtime Database, create a database. Copy its database URL into `databaseURL` in `firebase-config.js`.
4. In Build → Authentication → Sign-in method, enable **Email/Password**.
5. In Authentication → Users, add a staff email and password.
6. In Realtime Database → Rules, paste the rules from `database.rules.json` and publish them.
7. Upload all files in this folder to a static host (for example, Netlify, GitHub Pages, or your web host).
8. Open the deployed `staff.html` and sign in. Give customers the deployed `index.html` link, or make a QR code that points to that link.

## Important notes
- This is a student-project prototype. The public customer page can create queue tokens. Public queue reads are enabled so customers can see live position.
- The rules permit unauthenticated token creation with basic validation so the customer page can work without customer accounts. Public websites can be abused; for a real business, move token creation to a trusted server/Cloud Function, add rate limits, and tighten database rules.
- Estimated wait is a simple estimate of 5 minutes per person and is not a guarantee.
- Queue data is grouped by local calendar date. Staff should use Reset only when appropriate.
- No customer name or phone number is collected.
- Firebase configuration values are identifiers, not passwords, but database rules and authentication are essential.
