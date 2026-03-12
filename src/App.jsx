import { Route, Routes } from "react-router-dom";
import AllDetailsPage from "./pages/AllDetailspage";
import NavComponent from "./Component/NavComponent";

import Bodypage from "./pages/Bodypage";


const App = () => {

  return (
    <>


      <Routes>
        <Route path="/" element={<Bodypage />} />
        <Route path="/about" element={<AllDetailsPage />} />
      </Routes>
    </>
  );
}


export default App;
