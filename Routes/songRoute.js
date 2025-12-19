import express from 'express'
import { UploadSong,getallsong,getsongbyid } from '../controllers/songController.js'
import upload from '../Multer.js'
const Songroute = express.Router()


Songroute.post("/uploadsong", upload.single("file"),UploadSong)
Songroute.get("/getallsong",getallsong)
Songroute.get("/getbyid/:id",getsongbyid)

export default Songroute
