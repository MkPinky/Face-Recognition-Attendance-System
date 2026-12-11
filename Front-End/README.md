# Face Recognition Based Attendance System — Login UI

## Run
1. Extract this folder.
2. Open it in VS Code.
3. Open Terminal in this folder.
4. Run `npm.cmd install`
5. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` if needed.
6. Run `npm.cmd run dev`
7. Open the local URL shown by Vite.

## Included
- Single continuous two-column login page (no gap, no carousel/slider).
- Left side: supplied reference illustration with system title overlaid.
- Right side: functional Faculty/Admin role tabs, email/password inputs, show/hide password, remember me, sign-in form.
- CSS animated detection frame, camera glow, camera beam, moving monitor scanline, live-status pulse, subtle floating particles, crest halo and button shimmer.
- Responsive mobile layout.

## Backend integration
The login request currently calls `POST /api/auth/login` with `{ email, password }`.
Expected response: `{ access_token, role, user? }` (or `{ token, role, user? }`).
Adjust `src/components/Login.jsx` if your FastAPI contract uses different field names or dashboard routes.
The camera/face artwork is a visual demonstration; actual camera recognition is handled by the Python backend.
