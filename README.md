# Atlas Journal

A premium local travel journal prototype built with plain HTML, CSS, and JavaScript.

## Run locally

From `/Users/tobiasbergdahlpersson/Desktop/Travel App`, start a local server:

```bash
python3 -m http.server 4173
```

Then open:

[http://localhost:4173](http://localhost:4173)

## Run with Streamlit

This project also includes a Streamlit wrapper so you can deploy it on Streamlit Community Cloud.

Run locally with:

```bash
cd "/Users/tobiasbergdahlpersson/Desktop/Travel App"
streamlit run streamlit_app.py
```

Then open the local URL Streamlit prints in Terminal, usually:

[http://localhost:8501](http://localhost:8501)

## What is included

- Fixed top navigation with smooth section jumps
- Interactive world footprint map for visited countries and bucket-list countries
- Top 10 travel experiences with route mapping, transport timeline, and photo gallery
- "Adding friends" section with localStorage-backed friend profiles and social travel map
- `streamlit_app.py` wrapper for Streamlit deployment

## Notes

- The world maps load geographic data through CDN-hosted `d3`, `topojson-client`, and `world-atlas`.
- Friend data is stored in your browser only, so refreshing the page keeps added friends on the same device/browser.
