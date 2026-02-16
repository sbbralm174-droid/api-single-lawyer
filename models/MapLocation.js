// models/MapLocation.js
import mongoose from "mongoose";

const mapLocationSchema = new mongoose.Schema({
  embedUrl: {
    type: String,
    required: true
  }
});

export default mongoose.models.MapLocation || mongoose.model("MapLocation", mapLocationSchema);
