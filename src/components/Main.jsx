import { useState } from "react";

function Main(props) {
   const [note, setNote] = useState({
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
      
      props.setNotes(prevValue => [...prevValue, note]);
      setNote({
         title: "",
         text: ""
      });
      console.log(props.notes);
   }

   return (
      <main>
         <form onSubmit={(e) => handleSubmit(e)}>
            <input placeholder="Title" name="title" onChange={(e) => handleNoteChange(e)} value={note.title}/>
            <textarea placeholder="Take a note..." name="text" rows="8" onChange={(e) => handleNoteChange(e)} value={note.text}/>
            <button type="submit">Add</button>
         </form>
      </main>
   );
}

export default Main;
