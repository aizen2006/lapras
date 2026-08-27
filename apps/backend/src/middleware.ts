import multer  from "multer";

// memoryStorage so req.file.buffer is populated for the Sarvam upload.
// Files are held in RAM, so cap the size to keep a large upload from exhausting it.
export const uploads = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 25 * 1024 * 1024 },
});

