import { useState } from "react";

function Notes(props) {
   function handleDelete(id) {
      props.setNotes(prevValue => {
         return prevValue.filter(el => el.id !== id);
      });
   } 

   return (
      <div className="notes">
         {props.notes.map((el, id) => (
            <div className="note" key={id}>
               <h2>{el.title}</h2>
               <h3>{el.text}</h3>
               <button className="btn-delete" onClick={() => handleDelete(el.id)}>Delete</button>
            </div>
         ))}
      </div>
   );
}

export default Notes;