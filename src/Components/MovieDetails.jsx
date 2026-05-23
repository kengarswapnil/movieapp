import React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Moviedata } from '../assets/data'

const MovieDetails = ({ movie, setMoive }) => {



  const { id } = useParams();
  const m = movie.find((item) => item.id == id)
  const navigate = useNavigate()
  const getStars = (rating) => {
    const starCount = Math.floor(rating / 2);
    return "⭐".repeat(starCount);
  };

  function Delete(id) {
    const raw = localStorage.getItem("Movieapp")
    const data = raw ? JSON.parse(raw) : []
    const updated = data.filter((item) => item.id != id)
    localStorage.setItem("Movieapp", JSON.stringify(updated))
    setMoive([...Moviedata, ...updated])
    navigate('/')
  }



  return (
    <>
      <div className='bg-danger p-2'>
        <Link to="/" className='btn btn-warning'>Back</Link>
      </div>
      <div className="conatiner m-5">
         <div className="row">
          <div className="col-6">
            <img src={m.img} className='customM' alt="" />
          </div>
           <div className="col-6 border p-3 rounded">
                <h5 className="card-title mb-3">{m?.title}</h5>
            <p className="card-text">{m?.description || m?.des}</p>
            <p className=" m-1 mb-1 ">Rating: {getStars(m?.rating)}</p>
            <br />
            <button className='btn btn-danger me-2' onClick={() => Delete(m.id)}>Delete</button>
            <Link to={`/update/${m.id}`} className='btn btn-warning'>Update</Link>
           </div>
         </div>

        {/* <div className="card" style={{ width: "18rem" }}>
          <div className="card-body">
            <h5 className="card-title">{m?.title}</h5>
            <p className="card-text">{m?.description || m?.des}</p>
            <p className="btn btn-primary m-1 ">Rating: {m?.rating}</p>
            <button className='btn btn-danger' onClick={() => Delete(m.id)}>Delete</button>
            <Link to={`/update/${m.id}`} className='btn btn-warning'>Update</Link>
          </div>
        </div> */}
      </div>
    </>
  )
}

export default MovieDetails
