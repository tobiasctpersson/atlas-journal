from __future__ import annotations

import re
from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components


APP_DIR = Path(__file__).parent
FRAME_HEIGHT = 4200


def build_embedded_app() -> str:
    html = (APP_DIR / "index.html").read_text(encoding="utf-8")
    css = (APP_DIR / "styles.css").read_text(encoding="utf-8")
    js = (APP_DIR / "app.js").read_text(encoding="utf-8")

    html = re.sub(r'<link rel="icon" href="\./favicon\.svg" type="image/svg\+xml" />\s*', "", html)
    html = html.replace('<link rel="stylesheet" href="./styles.css" />', f"<style>\n{css}\n</style>")
    html = html.replace('<script src="./app.js"></script>', f"<script>\n{js}\n</script>")

    return html


st.set_page_config(page_title="Atlas Journal", layout="wide", initial_sidebar_state="collapsed")

st.markdown(
    """
    <style>
      #MainMenu,
      header[data-testid="stHeader"],
      footer {
        visibility: hidden;
      }

      .stApp,
      .main,
      section[data-testid="stMain"] {
        background: #030914;
      }

      .block-container {
        padding: 0;
        max-width: none;
      }

      iframe {
        border: 0;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

components.html(build_embedded_app(), height=FRAME_HEIGHT, scrolling=True)
