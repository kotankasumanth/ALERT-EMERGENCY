ALERT EMERGENCY - starter prototype

Files:
- index.html: app layout
- style.css: app design
- app.js: demo SOS, local contacts, GPS and location sharing
- manifest.json + sw.js: basic PWA install/offline shell

Important safety notes:
- SOS is a DEMO countdown only. It does not send SMS, call contacts, or contact emergency services.
- The 112 link opens the phone dialer only after the user taps it.
- GPS permission is requested only after tapping Get location.
- Contacts are stored in this browser/device only (localStorage), not in a secure cloud account.
- For real emergency dispatch, SMS automation, or continuous background tracking, build and test a secure backend and obtain required permissions/consent. Never rely on this prototype as the only way to get emergency help.

To publish:
Upload all files in this folder to the root of a GitHub repository, then enable GitHub Pages from Settings > Pages > Deploy from a branch > main > /(root).
