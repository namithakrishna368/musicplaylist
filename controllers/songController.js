import { SongModel } from "../Models/song.js";
import {uploadToCloudinary} from "../Config/cloudinary.js"
import { log } from "node:console";

export const UploadSong = async(req,res)=>{
    try {
        
        if(!req.file){
            return res.status(400).json({error:"please upload an MP3 file"})
        }
       
        console.log("hayyy",req.file.path);
        const cloudinaryUrl = await uploadToCloudinary(req.file.path);

        if(!cloudinaryUrl){
            return res.status(500).json({error:"cloudinary upload failed!!"})
        }

        const song = await SongModel.create({
            title: req.body.title,
            artist: req.body.artist,
            filepath: cloudinaryUrl,
        });

        res.status(201).send({message:"file uploaded succesfully!!", song})
    } catch (error) {
        console.log(error);
        res.status(404).send("song doesn`t added !!")
           
    }
}

export const getallsong = async (req,res)=>{
    try {
        console.log("get all song");
        const user = await SongModel.find()
        console.log(user);

        res.status(200).json({message:"get all song successfully",playlistdata:user})
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server error"})
    }
}

export const getsongbyid = async (req, res) => {
  try {
      const { id } = req.params;   
      console.log("get song by id:", id);

      const user = await SongModel.findById(id);

      if (!user) {
      return res.status(404).json({ message: "Song not found" });
      }

      res.status(200).json({ message: "get the song by id", user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error" });
  }
}



