const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "YOUR_secret_key",
  mongoUri:
  process.env.MONGO_URI ||
  "mongodb+srv://dsharmarpht_db_user:Parth0305@cluster0.8dgnhr8.mongodb.net/MyPortfolio?retryWrites=true&w=majority&appName=Cluster0",
  };

export default config;