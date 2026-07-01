import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleChange = (note) => {
    setEditId(note._id);
    setTitle(note.title);
    setDesc(note.desc);
  };

  const handleCancel = () => {
    setEditId(null);
    setTitle("");
    setDesc("");
  };

  // Fetche Notes
  const fetcheNotes = async () => {
    const res = await axios.get("https://day-10notesapp.onrender.com/notes");
    setNotes(res.data.notes);
  };

  useEffect(() => {
    fetcheNotes();
  }, []);

  // Create Notes
  const createNotes = async (e) => {
    e.preventDefault();
    await axios.post("https://day-10notesapp.onrender.com/notes", {
      title,
      desc,
    });
    setTitle("");
    setDesc("");
    fetcheNotes();
  };

  // Update Notes
  const updateNotes = async (e) => {
    e.preventDefault();
    await axios.put(
      "https://day-10notesapp.onrender.com/notes/" + editId,
      { title, desc },
      { new: true },
    );
    setEditId("");
    setTitle("");
    setDesc("");
    fetcheNotes();
  };

  // Delete Notes
  const deleteNotes = async (noteId) => {
    await axios.delete("https://day-10notesapp.onrender.com/notes/" + noteId);
    fetcheNotes();
  };

  return (
    <div className="bg-gray-900 min-h-screen w-screen p-3 ">
      <div className="bg-gray-600 min-h-screen w-full flex flex-col p-5 gap-5">
        <h1 className="text-3xl font-bold text-gray-200 text-center">
          CREATE YOUR NOTES BY FILLINGUP THIS FORM
        </h1>
        <form
          onSubmit={editId ? updateNotes : createNotes}
          className="border-3 border-amber-50 p-5 flex flex-col gap-5"
        >
          <input
            className="border-1 border-pink-700 px-3 py-2 text-2xl text-white"
            type="text"
            name="title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            placeholder="Enter Your Note Title"
            required
          />
          <input
            className="border-1 border-pink-700 px-3 py-2 text-2xl text-white"
            type="text"
            name="desc"
            value={desc}
            onChange={(e) => {
              setDesc(e.target.value);
            }}
            placeholder="Enter Your Note Description"
            required
          />
          <button className="py-2 px-5 border-1 border-blue-200 cursor-pointer active:scale-95 text-2xl text-white bg-blue-900">
            {editId ? "SAVE CHANGES" : "CREATE"}
          </button>

          {editId && (
            <button
              onClick={() => {
                handleCancel();
              }}
              className="py-2 px-5 border-1 border-blue-200 cursor-pointer active:scale-95 text-2xl text-white bg-red-700"
            >
              CANCEL
            </button>
          )}
        </form>

        {/* Notes Container */}
        <div className="flex  flex-wrap gap-5 ">
          {/* One Note Structure */}
          {notes.length === 0 ? (
            <h1 className="text-2xl text-gray-200 font-semibold">
              NO NOTES HAVE BEEN CREATED YET!
            </h1>
          ) : (
            notes.map((note) => {
              return (
                <div className="w-115 h-50 bg-gray-800  border-1 border-gray-300 p-8">
                  <h1 className="text-2xl  text-white mb-2">
                    <span className="text-xl font-bold text-white mr-3">
                      Title:
                    </span>
                    {note.title}
                  </h1>

                  <h1 className="text-2xl  text-white mb-2">
                    <span className="text-xl font-bold text-white mr-3 ">
                      Description:
                    </span>
                    {note.desc}
                  </h1>
                  <button
                    onClick={() => {
                      handleChange(note);
                    }}
                    className="text-xl text-white py-1 px-5 mt-2 border-1 active:scale-95 border-blue-700 cursor-pointer mr-20"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      deleteNotes(note._id);
                    }}
                    className="text-xl text-white py-1 px-5 mt-2 border-1 active:scale-95 border-red-700 cursor-pointer  ml-35"
                  >
                    Delete
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
