import mongoose from "mongoose";

export const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is not set. Add your MongoDB Atlas connection string as MONGODB_URI in the backend environment (e.g. Render). Database features will not work until it is set.");
    return;
  }
  await mongoose.connect(process.env.MONGODB_URI).then(() => console.log("DB Connected"));
};
