import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Note from "./components/Note";

const App = () =>{
  const [notes , setNotes] = useState(["Learn React","Welcome to notes app!",]);
  const [newNote , SetNewNote] = useState("");

  const addNote = () =>{
    if(newNote.trim() === "") return;

    setNotes([...notes , newNote]);

    SetNewNote("");
  };
  return(
    <>
      <Navbar />

      <div className="notes-container">
        {notes.map((note , index) => (
          <Note key={index} text={note} />
        ))}
      </div>

      <div className="input-section">
        <input 
          type="text"
          placeholder="Enter a note..."
          value={newNote}
          onChange={(e)=> SetNewNote(e.target.value)}
        />

        <button onClick={addNote}>+</button>
      </div>
    </>
  );
};


export default App;
