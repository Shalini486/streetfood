const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/streetfood", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const users = [
  {
    name: "John Doe",
    email: "john@example.com",
    password: "Password123",
    isAdmin: false,
  },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    password: "Password456",
    isAdmin: false,
  },
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "Admin@123",
    isAdmin: true,
  },
];

async function seedUsers() {
  try {
    // Clear existing users
    await User.deleteMany({});
    console.log("❌ Existing users cleared");

    // Create users one by one so password hashing middleware runs
    const createdUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
    }
    
    console.log("✅ Users added successfully!");
    
    createdUsers.forEach(user => {
      console.log(`
📧 Email: ${user.email}
🔐 Password: ${users.find(u => u.email === user.email).password}
👤 Role: ${user.isAdmin ? 'Admin' : 'User'}
      `);
    });

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error seeding users:", err);
    mongoose.connection.close();
  }
}

seedUsers();
