const mongoose = require("mongoose");
const app = require("../server");

let connectionPromise = null;

async function ensureDbConnected() {
  if (mongoose.connection.readyState === 1) return;
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI);
  }
  try {
    await connectionPromise;
  } catch (err) {
    connectionPromise = null;
    throw err;
  }
}

module.exports = async (req, res) => {
  try {
    if (req.method !== "OPTIONS") {
      await ensureDbConnected();
    }
    return app(req, res);
  } catch (err) {
    console.error("Database connection error:", err);
    return res.status(500).json({
      error: {
        code: "INTERNAL_ERROR",
        message: "Đã có lỗi phía server. Vui lòng thử lại sau.",
      },
    });
  }
};
