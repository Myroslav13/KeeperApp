import { useState } from "react";
import "./App.css";
import Footer from "./components/footer";
import Main from "./components/Main";

function App() {
   const [notes, setNotes] = useState([]);

   return (
      <>
         <Footer></Footer>
         <Main notes={notes} setNotes={setNotes}></Main>
      </>
   );
}

export default App;
