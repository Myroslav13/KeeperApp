import { useState } from "react";
import "./App.css";
import Footer from "./components/footer";
import Main from "./components/Main";

function App() {
   const [count, setCount] = useState(0);

   return (
      <>
         <Footer></Footer>
         <Main></Main>
      </>
   );
}

export default App;
