import { Routes, Route } from "react-router"
import Main from "./pages/main/main"
import Submain from "./pages/main/submain/submain"



function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/submain" element={<Submain  />} />
        {/* About ... */}

        {/* Users ... */}

      </Routes>
    </>

  )
}

export default App
