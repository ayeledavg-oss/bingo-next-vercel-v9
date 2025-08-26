
# Bingo Next Vercel V9

- `/` → Cartel selection page  
- `/demo` → Single-player demo (auto-draw, validation)  
- `/play` → Multiplayer placeholder (next: Firestore real-time)  
- `/admin` → Admin panel (Habesha style, Firestore integrated)  
- `/api/health` → Healthcheck endpoint  

## Deploy on Vercel
1. Push this repo to GitHub.  
2. Import into Vercel.  
3. Add environment variables:
   - FIREBASE_PROJECT_ID
   - FIREBASE_CLIENT_EMAIL
   - FIREBASE_PRIVATE_KEY
   - ADMIN_PASS (default: admin123)
