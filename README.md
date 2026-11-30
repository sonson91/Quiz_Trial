# Kuis Multiplayer (50+ pemain)
1. Firebase Console > buat project > Build > Realtime Database > Create (region Singapore, test mode).
2. Project settings > Add Web App > salin config ke `public/firebase-config.js`.
3. Edit soal di `public/questions.js`.
4. Push folder ini ke GitHub.
5. `npm i -g firebase-tools` > `firebase login` > `firebase init hosting:github` (pilih repo) > `firebase deploy`.
6. Host buka `https://PROJECT.web.app/host.html` di proyektor; peserta scan QR / buka `https://PROJECT.web.app`.
