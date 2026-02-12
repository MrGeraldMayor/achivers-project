import Home from "./component/home"
import Splash from "./component/splash"
import { BrowserRouter, Routes, Route } from "react-router-dom"


function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/home" element={<Home/>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
