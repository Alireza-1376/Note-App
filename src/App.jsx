import { useEffect, useState } from "react";
import Header from "./components/Header";
import NoteAdd from "./components/NoteAdd";
import NoteList from "./components/NoteList";
import "./index.css";

const App = () => {
  const [note , setNote] = useState([]);

  useEffect(()=>{
    const getData = JSON.parse(localStorage.getItem("notes")) || [] ;
    setNote(getData)
  },[])

  return (
    <div className="container mx-auto xl:max-w-screen-lg">
      <Header note={note} setNote={setNote}/>
      <div className="md:flex">
        <div className="md:w-1/2">
          <NoteAdd setNote={setNote}/>
        </div>
        <div className="md:w-1/2">
          <NoteList note={note} setNote={setNote}/>
        </div>
      </div>
    </div>
  );
}

export default App;
