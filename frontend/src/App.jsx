import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Listings from "./components/Listings.jsx"
import Navbar from "./components/Navbar.jsx"
import AboutListing from "./components/AboutListing.jsx"
import EditListing from "./components/EditListing.jsx"
import CreateListing from "./components/CreateListing.jsx"

import './App.css'


function App() {

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/listings' element={<Listings />} />
        <Route path='/listings/:id' element={<AboutListing />} />
        <Route path='/listings/:id/edit' element={<EditListing />} />
        <Route path='/listings/add_new_listing' element={<CreateListing />} />
      </Routes>
    </Router>
  )
}

export default App
