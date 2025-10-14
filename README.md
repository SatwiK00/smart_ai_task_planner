# 🧠 AI Task Planner

A full-stack web application that uses Google's Gemini AI to break down complex goals into actionable task plans with dependencies and timelines.

## ✨ Features

- **AI-Powered Planning**: Uses Google Gemini 2.5 Flash to generate intelligent task breakdowns
- **Interactive UI**: Clean, responsive React frontend with Tailwind CSS
- **Task Dependencies**: Automatically identifies and displays task dependencies
- **Timeline Estimation**: Provides realistic time estimates for each task
- **Data Persistence**: Saves plans to MongoDB for future reference
- **Real-time Generation**: Fast AI response with loading states and error handling

## 🏗️ Architecture

```
ai_planner/
├── backend/                 # Node.js/Express API server
│   ├── config/             # Database configuration
│   ├── controllers/        # Business logic (AI integration)
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   └── server.js          # Main server file
├── frontend/              # React/Vite application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.jsx        # Main application
│   │   └── main.jsx       # Entry point
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **Google Gemini API Key** ([Get one here](https://makersuite.google.com/app/apikey))

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd ai_planner
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/ai_planner

# Google Gemini API Key
GEMINI_API_KEY=your_actual_gemini_api_key_here

# Server Port
PORT=5000
```

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## 📖 Usage

1. **Enter Your Goal**: Type a complex goal or project in the input field
   - Example: "Launch a new SaaS product in 3 months"
   - Example: "Learn React and build a portfolio website"

2. **Generate Plan**: Click "Generate Plan" to let AI break down your goal

3. **Review Tasks**: The AI will create:
   - Detailed task breakdowns
   - Task dependencies
   - Realistic timelines

4. **Follow the Plan**: Use the generated plan as your roadmap

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Google Gemini AI** - AI task generation
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client

## 🔧 API Endpoints

### POST `/api/planner`
Generate a new task plan

**Request:**
```json
{
  "goal": "Your goal here"
}
```

**Response:**
```json
{
  "goal": "Your goal here",
  "plan": [
    {
      "task_breakdown": "Task description",
      "dependencies": ["Previous Task"],
      "estimated_timeline": "Day 1-2"
    }
  ]
}
```

### GET `/api/planner`
Retrieve all saved plans

## 🗄️ Database Schema

### TaskPlan Model
```javascript
{
  goal: String,           // The original goal
  plan: Mixed,           // The AI-generated task array
  createdAt: Date       // Timestamp
}
```

## 🎨 UI Components

### App.jsx
- Main application component
- Handles form submission and state management
- Manages loading and error states

### PlanDisplay.jsx
- Displays generated plans in a table format
- Shows task breakdown, dependencies, and timelines
- Responsive design with hover effects

## 🔒 Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/ai_planner
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

### Frontend (.env) - Optional
```env
VITE_API_ENDPOINT=http://localhost:5000/api/planner
```

## 🚨 Troubleshooting

### Common Issues

1. **"Failed to generate a plan"**
   - Check if MongoDB is running
   - Verify your Gemini API key is valid
   - Check backend console for errors

2. **CORS Errors**
   - Ensure backend is running on port 5000
   - Check if CORS is properly configured

3. **Database Connection Issues**
   - Verify MongoDB is installed and running
   - Check your MONGO_URI in the .env file

4. **Frontend Not Loading**
   - Ensure frontend dependencies are installed
   - Check if Vite dev server is running on port 5173

### Debug Mode

Enable detailed logging by checking the browser console and backend terminal for error messages.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) for powerful AI capabilities
- [React](https://reactjs.org/) for the amazing frontend framework
- [Tailwind CSS](https://tailwindcss.com/) for beautiful styling
- [MongoDB](https://www.mongodb.com/) for reliable data storage

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Search existing [Issues](../../issues)
3. Create a new issue with detailed information

---

**Happy Planning! 🎯**
