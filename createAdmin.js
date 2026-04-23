require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("./models/Admin");

mongoose
  .connect(
    "mongodb+srv://merndesiqna_db_user:7v8O5G6vYo5lqJG8@cluster0.c1gggji.mongodb.net/hospitalDB",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  )
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ Could not connect to MongoDB", err));

async function createAdmin() {
  const admin = new Admin({
    firstName: "abc",
    lastName: "xyz",
    email: "abc@gmail.com",
    password: "xyz123",
    role: "admin",
  });

  try {
    await admin.save();
    console.log("✅ Admin created successfully");
  } catch (error) {
    console.error("❌ Error creating admin:", error);
  } finally {
    mongoose.connection.close();
  }
}

createAdmin();
