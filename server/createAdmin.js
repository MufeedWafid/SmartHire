const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

(async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/YOUR_DB_NAME");

    const hashedPassword = await bcrypt.hash("adminpassword", 10);

    const adminUser = new User({
      name: "Admin",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin", // <-- important
    });

    await adminUser.save();
    console.log("✅ Admin user created successfully!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
