# PatriotHacks Project

A full-stack application with Next.js frontend and FastAPI backend.

WE ARE SO WINNING!

## Project Structure

```
patriothacks/
├── frontend/          # Next.js frontend application
│   ├── app/          # Next.js app directory
│   ├── public/       # Static assets
│   └── package.json
├── backend/          # FastAPI backend application
│   ├── main.py       # Main FastAPI application
│   ├── requirements.txt
│   └── .env.example
└── README.md
```

## Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- Git

## Setup Instructions

### Quick Setup (Windows)

1. **Setup Backend:**
   ```bash
   setup-backend.bat
   ```

2. **Setup Frontend:**
   ```bash
   setup-frontend.bat
   ```

3. **Start Both Servers:**
   ```bash
   start-dev.bat
   ```

### Manual Setup

#### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On macOS/Linux
pip install -r requirements.txt
cp .env.example .env
```

#### Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Start Backend (FastAPI)

```bash
cd backend
venv\Scripts\activate  # On Windows
uvicorn main:app --reload --port 8000
```

The backend will be available at:
- API: http://localhost:8000
- API Documentation: http://localhost:8000/docs
- Alternative docs: http://localhost:8000/redoc

### Start Frontend (Next.js)

```bash
cd frontend
npm run dev
```

The frontend will be available at:
- http://localhost:3000

## API Endpoints

- `GET /` - Root endpoint
- `GET /api/health` - Health check endpoint
- `GET /api/items` - Get all items
- `POST /api/items` - Create a new item
- `GET /api/items/{item_id}` - Get a specific item

## Technology Stack

### Frontend
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

### Backend
- FastAPI
- Python 3.8+
- Uvicorn
- Pydantic

## Development

The Next.js development server proxies API requests to the FastAPI backend automatically. See `frontend/next.config.ts` for the proxy configuration.

## Building for Production

### Frontend
```bash
cd frontend
npm run build
npm start
```

### Backend
```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```
