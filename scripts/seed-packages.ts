import { connectDB } from "../src/lib/db";
import { Package } from "../src/models/package.model";

const data = [
  { name: "Basic 10", type: "internet", price: 500, speed: 10, features: ["Unlimited data", "24/7 support"] },
  { name: "Standard 20", type: "internet", price: 800, speed: 20, features: ["Unlimited data", "Free router"] },
  { name: "Premium 50", type: "internet", price: 1200, speed: 50, features: ["Unlimited data", "Static IP option"] },
  { name: "TV Basic", type: "tv", price: 300, channels: 80, features: ["SD channels"] },
  { name: "TV Plus", type: "tv", price: 500, channels: 150, features: ["HD channels", "Sports"] },
];

async function run() {
  const mongoose = await connectDB();
  await Package.deleteMany({});
  await Package.insertMany(data);
  console.log("Seeded", data.length, "packages");
  await mongoose.disconnect();
}
run();