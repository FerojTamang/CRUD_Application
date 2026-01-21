require("dotenv").config(); 

const app = require("./src/app");
const connectDB = require("./src/config/db");

// connect to database
connectDB();

const PORT = process.env.PORT || 5000;

// starting a server
app.listen(PORT, () => 
  console.log(`Server running on port ${PORT}`)
);
