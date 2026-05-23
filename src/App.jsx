
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import MoveList from './Components/MoveList'
import CreateMovie from './Components/CreateMovie'
import MovieDetails from './Components/MovieDetails'
import { useEffect, useState } from 'react'
import { ToastContainer } from 'react-toastify';
import { Moviedata } from './assets/data'
import 'react-toastify/dist/ReactToastify.css';

<ToastContainer />

function App() {
  const [movie, setMoive] = useState([]);

  function Fetchdata() {
    const raw = localStorage.getItem("Movieapp")
    const saved = raw ? JSON.parse(raw):[]
     setMoive([...Moviedata,...saved])
  }


  useEffect(() => {
    Fetchdata()
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MoveList movie={movie}
        
        />}></Route>
        <Route path='/create' element={<CreateMovie movie={movie} setMoive={setMoive} />}></Route>
        <Route path='/movie/:id' element={<MovieDetails movie={movie} setMoive={setMoive}/>}></Route>
        <Route path='/update/:id' element={<CreateMovie movie={movie} setMoive={setMoive} />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  )
}

export default App
