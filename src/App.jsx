import { useState } from "react";
import "./App.css";
import Footer from "./components/footer";
import Main from "./components/Main";
import Notes from "./components/Notes";
import Header from "./components/Header";

function App() {
   const [notes, setNotes] = useState([]);

   return (
      <>
         <Header></Header>
         <Main notes={notes} setNotes={setNotes}></Main>
         <Notes notes={notes} setNotes={setNotes}></Notes>
         <Footer></Footer>
      </>
   );
}

export default App;
