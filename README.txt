FutterBilanz Testversion 0.8 – Cloudflare-Paket

Dieses Paket enthält die App und den Foto-Server (_worker.js). Alles liegt im Hauptordner.

1. Kostenloses Konto bei github.com anlegen, neues Repository erstellen und ALLE Dateien dieses Ordners hochladen (auch _worker.js).
2. Kostenloses Konto bei cloudflare.com anlegen. Workers & Pages > neues Projekt > Pages > mit Git verbinden > dein Repository wählen.
3. Einstellungen: Framework "None", kein Build-Befehl, Ausgabeordner leer lassen (oder /). Deploy starten.
4. Schlüssel holen: console.anthropic.com, Guthaben aufladen, Ausgabenlimit setzen, unter API Keys einen Schlüssel erstellen.
5. Im Cloudflare-Projekt unter Settings > Variables and Secrets zwei verschlüsselte Variablen anlegen:
   ANTHROPIC_API_KEY = dein Schlüssel
   APP_TOKEN = ein selbst gewähltes Passwort
   Danach neu deployen.
6. Die Adresse (https://DEINPROJEKT.pages.dev) in Safari öffnen, Teilen > Zum Home-Bildschirm.
7. In der App: Sicherung > Server: dieselbe Adresse und das APP_TOKEN eintragen.

Hinweise
- Ohne Schritte 4 bis 7 läuft die App trotzdem, nur die Foto-Erkennung fehlt.
- Der API-Schlüssel gehört nur in Cloudflare, nie in die App.
- Fotos werden zur Auswertung an die Anthropic-API gesendet. Datenschutz vorher prüfen. Cloudflare führt den Server weltweit verteilt aus, nicht fest in der EU.
- Bei neuer Version in sw.js den Cache-Namen (fb08) erhöhen.
- Menüpunkte der Anbieter können anders heißen.
