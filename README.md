This repo will contain: React components React Router Hooks for API calls Pages for bookshop and library UI for immersive navigation Styles (CSS fundamentals, as required) Your AI assistant UI
## Frontend Setup & Run

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd bookhub-frontend-
```

2. Install dependencies:
```bash
npm install
```

### Running the Frontend

#### Development Mode:
```bash
npm run dev
```
The application will be available at: `http://localhost:5173`

#### Build for Production:
```bash
npm run build
```

#### Preview Production Build:
```bash
npm run preview
```

### Configuration

Make sure your backend is running on `http://localhost:8000` or update the API URL in `src/config.js`:
```javascript
const config = {
  API_BASE_URL: "http://127.0.0.1:8000/api"
};
```
