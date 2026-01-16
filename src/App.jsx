import { useState } from "react";
import "./App.css";
import Footer from "./components/footer";
import Main from "./components/Main";
import Notes from "./components/Notes";

function App() {
   const [notes, setNotes] = useState([]);

   return (
      <>
         <Footer></Footer>
         <Main notes={notes} setNotes={setNotes}></Main>
         <Notes notes={notes} setNotes={setNotes}></Notes>
      </>
   );
}

export default App;
