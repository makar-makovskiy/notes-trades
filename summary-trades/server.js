const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        const fileName = Date.now() + "-" + file.originalname;
        cb(null, fileName);
    }
});

const upload = multer({ storage });

app.post("/upload", upload.single("note"), (req, res) => {
    res.json({
        message: "Файл успешно загружен"
    });
});


app.get("/notes", (req, res) => {

    const files = fs.readdirSync("./uploads");

    const notes = files.map((file) => {
        return {
            name: file,
            url: "/uploads/" + file
        };
    });

    res.json(notes);
});

app.listen(PORT, () => {
    console.log(`Server started: http://localhost:${PORT}`);
});
