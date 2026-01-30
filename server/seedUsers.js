import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { faker } from "@faker-js/faker";
import connectDB from "./model/dbconn.js";
import User from "./model/schema.js";

dotenv.config();

const seedUsers = async () => {
  try {
    await connectDB();

    await User.deleteMany(); 
    console.log("Old users removed");

    const users = [];

    for (let i = 0; i < 50; i++) {
      users.push({
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        password: await bcrypt.hash("password123", 10),
        role: faker.helpers.arrayElement(["user", "admin"]),
      });
    }

    await User.insertMany(users);
    console.log("Users seeded successfully ");

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedUsers();
