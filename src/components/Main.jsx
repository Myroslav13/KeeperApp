import { useState } from "react";

function Main(props) {
   const [note, setNote] = useState({
      id: 0,
      title: "",
      text: ""
   });

   function handleNoteChange(e) {
      const {value, name} = e.target;

      setNote(prevValue => {
         return {
            ...prevValue,
            [name]: value
         };
      });
   }

   function handleSubmit(e) {
      e.preventDefault();
      
      if (!(note.title === "" || note.text === "")) {
         const lastId = props.notes.length > 0 ? props.notes[props.notes.length - 1].id : -1;
         const newNote = {
            ...note,
            id: lastId + 1
         };
         
         props.setNotes(prevValue => [...prevValue, newNote]);
         setNote({
            id: 0,
            title: "",
            text: ""
         });
      } else {
         alert("Please write up all the required data!");
      }
   }

   return (
      <main>
         <form onSubmit={(e) => handleSubmit(e)}>
            <input placeholder="Title" name="title" onChange={(e) => handleNoteChange(e)} value={note.title}/>
            <textarea placeholder="Take a note..." name="text" rows="5" onChange={(e) => handleNoteChange(e)} value={note.text}/>
            <button type="submit" className="btn-add">Add</button>
         </form>
      </main>
   );
}

export default Main;
