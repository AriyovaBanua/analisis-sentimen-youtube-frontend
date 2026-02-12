

# Sentiment Analysis Dashboard

A mobile-first React dashboard for analyzing YouTube video comment sentiments, with interactive charts, comment filtering, and analysis history.

---

## 1. Settings & API Configuration
- Settings page where users can enter/change the backend API URL
- Stored in localStorage so it persists across sessions
- Default to `http://localhost:8000`

## 2. Home Page
- Hero section with app title and description
- Prominent URL input form with:
  - YouTube URL text input with validation
  - Max results number input (1–1000, default 100)
  - Submit button with loading state
- Preview of last 5 analyses from history below the form

## 3. Results Dashboard
After submitting a URL, display results in a responsive layout:

### Summary Stats
- Total comments analyzed
- Count and percentage per sentiment (Positif / Negatif / Netral)
- Average confidence score

### Charts (Recharts)
- **Pie/Donut Chart** — sentiment distribution with color coding (Green/Gray/Red)
- **Bar Chart** — comment counts per sentiment category
- Interactive tooltips on both charts

### Comment List & Filtering
- Filter tabs: All, Positif, Negatif, Netral with live counts
- Text search input (debounced) to filter comments
- Virtualized list for performance with 1000+ comments
- Each comment shows: text, colored sentiment badge, confidence score

## 4. Analysis History
- Sidebar/drawer listing all past analyses from localStorage
- Each entry shows: date, video ID, total comments, sentiment summary
- Re-load past results with one click
- Delete individual entries or clear all

## 5. Error Handling & UX
- User-friendly error messages for invalid URL, rate limiting (with countdown timer), video not found, no comments
- Loading skeletons while fetching
- Form validation with real-time feedback

## 6. Responsive Layout
- **Mobile**: Single column, stacked charts and comments
- **Tablet**: Two-column layout begins
- **Desktop**: Full dashboard with sidebar history
- Dark mode support

## 7. Routing
- `/` — Home page with URL form and recent history
- `/dashboard` — Results display with charts, stats, and comments
- `/settings` — API URL configuration
- `/history` — Full analysis history view

