import mongoose from "mongoose";

const PlayListSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:true
        },
        songs: [
            { type: mongoose.Schema.Types.ObjectId, ref: "SongData" }
        ],
        owner: { 
            type: mongoose.Schema.Types.ObjectId, ref: "UserData",
             required: true,
        }
    }
)

export const PlaylistModel = mongoose.model("PlaylistData", PlayListSchema);