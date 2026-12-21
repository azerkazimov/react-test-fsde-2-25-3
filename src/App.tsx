import { Route, Routes } from "react-router"
import About from "./pages/about/about"
import Main from "./pages/main/main"
import Submain from "./pages/main/submain/submain"
import Subsubmain from "./pages/main/submain/subsubmain/subsubmain"
import Users from "./pages/users/users"


function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/submain" element={<Submain />} />
        <Route path="/submain/subsubmain" element={<Subsubmain />} />
        {/* About ... */}
        <Route path="/about" element={<About />} />
        {/* Users ... */}
        <Route path="/users" element={<Users />} />
      </Routes>
    </>

  )
}

export default App
