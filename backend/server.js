const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');  // Import the auth.js routes file
const timerRoutes = require('./routes/timer');  // Import the new timer.js routes file
const leaderboardRoute = require('./routes/leaderboard');
const notesRoute = require("./routes/notes"); // Import notes routes
const questionsRoutes = require("./routes/questions");


dotenv.config(); // Load environment variables

const app = express();
app.use(express.json());  // Make sure you're using express.json() to parse JSON in the body

// Serve static files from the 'login' directory
app.use(express.static(path.join(__dirname, '..', 'login'))); // This makes the 'login' folder accessible to the frontend
app.use(express.static(path.join(__dirname,'..','home')));
app.use('/sub_pages',express.static(path.join(__dirname,'..','sub_pages')));
app.use('/timer',express.static(path.join(__dirname,'..','timer')))
app.use("/tasks", require("./routes/tasks")); // Task routes
app.use('/timer', timerRoutes);  // Add this line to use the new timer routes
app.use('/leaderboard', leaderboardRoute);  // Attach the leaderboard route
app.use("/notes", notesRoute); // Use the notes route
app.use("/questions", questionsRoutes);



// Use the authentication routes
app.use('/auth', authRoutes);  // Now all routes defined in auth.js will be prefixed with '/auth'

// Your MongoDB connection
const mongoURI = process.env.MONGO_URI;
mongoose.connect(mongoURI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Error connecting to MongoDB:", err));

// Serve the login page on the root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'login', 'index.html'));  // Serve the login page
});

//serve the homepage i believe
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, '../home/home_page.html'));
});

app.get('sub_pages/:page',(req,res)=>{
  const page=req.params.page;
  const filePath=path.join(__dirname,'..','sub_pages',`${page}.html`)
  res.sendFile(filePath,(err)=>{
    if(err){
      res.status(404).send("Page not Found");
    }
  })
})

app.get('/timer',(req,res)=>{
  res.sendFile(path.join(__dirname,'../timer/timer.html'));
})

app.get('/leaderboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'sub_pages', 'leaderboard.html'));
});

app.get("/notes", (req, res) => {
  res.sendFile(path.join(__dirname, "sub_pages", "subjects.html"));
});

// Start the server
const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
