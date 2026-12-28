// Adds starter categories (a post cannot be created without one). Safe to re-run.
require("dotenv").config();
const mongoose = require("mongoose");
const Category = require("../src/models/Category.model");
const dns = require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"])

const names = ["technology", "programming", "lifestyle", "travel", "education"];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  for (const name of names) {
    if (!(await Category.exists({ name }))) await Category.create({ name });
  }
  console.log("categories ready");
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
