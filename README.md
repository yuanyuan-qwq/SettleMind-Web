# SettleMind Web

Run from this folder with Python 3.

    python -m http.server 4173 --bind 127.0.0.1 --directory public

Open http://127.0.0.1:4173/ and resize the window to switch between the phone layout (up to 760 CSS pixels) and desktop layout.

For browser checks, keep the server running and use a second terminal.

    python -m pip install playwright
    python -m playwright install chromium
    python tests/verify.py

Netlify serves only public/ via netlify.toml. No build step is required. The Google Play buttons open a testing notice until a store URL is available.
