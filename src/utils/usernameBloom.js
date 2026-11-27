const { BloomFilter } = require("bloom-filters");
const User = require("../models/user.models");
const usernameBloom = BloomFilter.create(1_000_000, 0.01);

let isInitialized = false;

// Load existing usernames from MongoDB
const initializeUsernameBloom = async () => {
  const cursor = User.find({}).select("username").lean().cursor();

  for await (const user of cursor) {
    if (user.username) {
      usernameBloom.add(user.username);
    }
  }

  isInitialized = true;

  console.log("Username Bloom Filter initialized");
};

const hasUsername = (username) => {
  if (!isInitialized) {
    throw new Error("Username Bloom Filter is not initialized");
  }

  return usernameBloom.has(username);
};

const addUsername = (username) => {
  if (!isInitialized) {
    throw new Error("Username Bloom Filter is not initialized");
  }

  usernameBloom.add(username);
};

module.exports = {
  initializeUsernameBloom,
  hasUsername,
  addUsername,
};
