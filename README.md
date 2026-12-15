# Daily Brew — E-Commerce Storefront & AI Customer Assistant

A full-stack specialty coffee assignment repository for **Daily Brew**, organized into two independent applications:

- **`Part-A/`** — A responsive, JSON-driven **React + Vite** cold brew e-commerce storefront styled with a warm ivory & deep burgundy editorial UI/UX (`#F8F7F0` / `#411613`, `PT Serif` + `Poppins`).
- **`Part-B/`** — **Brew Buddy**, a **Python + Streamlit** AI customer support assistant featuring Okapi BM25 + Hinglish retrieval, safety guardrails, SQLite chat history persistence, and automatic offline Knowledge Base fallback when no LLM API key is configured.

---

## Repository Structure

```text
Assignment/
├── .streamlit/
│   └── config.toml            # Shared Streamlit theme settings
├── Part-A/                    # React + Vite Cold Brew Storefront
│   ├── public/
│   │   ├── data/
│   │   │   ├── offer-config.json
│   │   │   └── products/      # catalog.json + 4 Cold Brew SKU JSON files
│   │   └── images/            # Product & fallback SVG assets
│   ├── src/
│   │   ├── components/        # Header, Hero/ProductPage, Gallery, Details, CartDrawer, OrderHistoryDrawer, Footer, etc.
│   │   ├── utils/             # validators.js, offerUtils.js, checkoutValidation.js, orderHistory.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tests/                 # Node test runner suite (14 tests)
│   ├── index.html
│   ├── package.json
│   └── README.md
├── Part-B/                    # Brew Buddy AI Customer Assistant
│   ├── app/                   # chatbot.py, config.py, history.py (SQLite), kb_loader.py, llm.py, prompts.py, retrieval.py, safety.py
│   ├── eval/                  # 15 evaluation questions, expected rubric, and quality runner
│   ├── kb/
│   │   └── daily_brew_kb.json # 18-entry Daily Brew knowledge base
│   ├── tests/                 # Pytest + Streamlit AppTest suite (67 tests)
│   ├── ui/
│   │   └── streamlit_app.py   # Coffee-themed Streamlit Q&A web interface
│   ├── baseline.py            # Full-KB baseline CLI
│   ├── optimized.py           # Retrieval-optimized + safety-hardened CLI
│   ├── evaluate.py            # Token/latency/cost comparison runner
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
├── .gitignore
└── README.md
```

---

## Part A — Daily Brew Storefront (`Part-A/`)

### Highlights
- **Editorial Café UI/UX**: Sticky navigation header, full-bleed atmospheric hero banner, centered brand story section, 4-flavor circular cold brew selector, dark burgundy benefits band, and floating back-to-top navigation.
- **JSON-Driven Product & Offer System**: Dynamically loads and validates 4 Cold Brew SKUs (`Classic`, `Hazelnut`, `Vanilla`, `Dark Mocha`) from `Part-A/public/data/products/*.json` and date-gates promotional banners via `Part-A/public/data/offer-config.json`.
- **Shopping Cart, Promo & Demo Order Tracking**:
  - `Rs.` currency formatting across product cards, cart totals, and receipts
  - Quantity stepper (`1`–`20`), promo code application, and demo checkout (delivery address + Card, NetBanking, or Cash on Delivery validation)
  - `localStorage`-backed Order History drawer with stage-by-stage delivery tracking (`Order Booked` → `Brewed & Chilled Pack` → `Out for Delivery` → `Delivered`)

### Run & Verify Part A
```powershell
cd Part-A
npm install
npm run dev       # Starts local dev server at http://localhost:5173/
```

Other scripts:
```powershell
npm test          # Runs 14 unit, checkout, order history, and Vite SSR render tests
npm run lint      # Runs oxlint across source & test files
npm run build     # Builds production bundle into dist/
```

---

## Part B — Brew Buddy Assistant (`Part-B/`)

### Highlights
- **Token-Efficient Retrieval (`app/retrieval.py`)**: Uses Okapi BM25 with English inflection normalization and `HINGLISH_SYNONYMS` expansion over `kb/daily_brew_kb.json` (18 entries), sending only the top 2–3 relevant entries instead of the entire KB.
- **Safety & Domain Guardrails (`app/safety.py`)**: Enforces medical/pregnancy/heart safety disclaimers (advising doctor consultation), order-number escalation without fabricated tracking, empathetic handling of frustrated customers, and off-topic redirects.
- **Clean Q&A Web UI + SQLite History (`ui/streamlit_app.py`, `app/history.py`)**:
  - Persistent conversation history, search, rename, delete, message editing, copy, feedback, and regenerate actions stored in SQLite.
  - Works immediately without an API key via built-in local Knowledge Base retrieval (`_answer_from_local_kb()`), or connects to live **Google Gemini** (`google-genai`) / **Groq** (`groq`) models when configured in `.env`.

### Run & Verify Part B
```powershell
cd Part-B
pip install -r requirements.txt
streamlit run ui/streamlit_app.py   # Starts local UI at http://localhost:8501
```

Optional live LLM configuration:
```powershell
Copy-Item .env.example .env
# Set GEMINI_API_KEY or GROQ_API_KEY in .env
```

CLI & evaluation scripts:
```powershell
python baseline.py "How should I store cold brew?"
python optimized.py "Cold brew fridge mein kitne din rakh sakte hain?"
python evaluate.py
python -m pytest -v                 # Runs all 67 unit & Streamlit AppTest tests
```

---

## Documentation
- Detailed Part A documentation: [Part-A/README.md](Part-A/README.md)
- Detailed Part B documentation: [Part-B/README.md](Part-B/README.md)
