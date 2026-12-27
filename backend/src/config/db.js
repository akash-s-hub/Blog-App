const mongoose = require("mongoose");

async function connectDB() {
  try {
    console.log("connecting to db...");
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("db connected successfully.");

    mongoose.connection.on("error", (err) => {
      console.error("MongoDB Connection Error: ", err);
    })

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected");;
    })
  } catch (err) {
    console.error("db connection failed: ", err);
  }
}

module.exports = connectDB;