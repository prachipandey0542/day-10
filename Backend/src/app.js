require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const app = express();

const notesModel = require("./models/notes.model.js");

app.use(express.json());
app.use(express.static("./public"));
app.use(cors());
app.use(morgan("dev"));

// Create Notes
app.post("/notes", async (req, res) => {
  const { title, desc } = req.body;
  const note = await notesModel.create({ title, desc });
  res.status(201).json({ msg: "Notes Created Successfully....", note });
});

// Read Notes
app.get("/notes", async (req, res) => {
  const notes = await notesModel.find();
  res.status(200).json({
    msg: "Notes Fetched Successfully....",
    notes,
  });
});

// Update Notes
app.put("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { title, desc } = req.body;

  await notesModel.findOneAndUpdate(
    { _id: id },
    { title, desc },
    { new: true },
  );
  res.status(200).json({
    msg: "Notes Updated Successfully....",
  });
});

// Delete Notes
app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await notesModel.findOneAndDelete({ _id: id });
  res.status(200).json({
    msg: "Notes Deleted Successfully....",
  });
});

app.use("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "/public/index.html"));
});

module.exports = app;
