const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn("MONGODB_URI no esta configurada. Conexion omitida.");
    return;
  }

  await mongoose.connect(uri);
  console.log("MongoDB conectado");
};

module.exports = connectDB;
