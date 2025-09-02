import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect("mongodb://127.0.0.1:27017/scraperDB");
    console.log("✅ Connecté à MongoDB");
  } catch (err) {
    console.error("❌ Erreur MongoDB :", err);
    process.exit(1); // arrête le serveur si la connexion échoue
  }
};

export default connectDB;
