
import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'react-toastify';
import { Moviedata } from '../assets/data';

const CreateMovie = ({ movie, setMoive }) => {
  const { id } = useParams();
  const exist = movie.find((item) => item.id == id)

  // const [title, setTitle] = useState("");
  // const [des, setDes] = useState("");
  // const [rating, setRating] = useState("")

  const [title, setTitle] = useState(exist?.title || "");
  const [des, setDes] = useState(exist?.des || exist?.description || "");
  const [rating, setRating] = useState(exist?.rating || "")

  function handleData(e) {
    e.preventDefault();

    const raw = localStorage.getItem("Movieapp")
    const existing = raw ? JSON.parse(raw) : []


    if (id) {
      const updated = movie.map((m) => m.id == id ? { ...m, title, des, rating: Number(rating) } : m)
      localStorage.setItem("Movieapp", JSON.stringify(updated))
      setMoive(updated)

    } else {

      const newData = {
        id: Date.now(),
        title: title,
        des: des,
        rating: Number(rating)
      }


      const updatedMovie = [...existing, newData];
      localStorage.setItem("Movieapp", JSON.stringify(updatedMovie))
      setMoive([...Moviedata, ...updatedMovie])
      toast.success("Movie Added Successfully 🎉");
    }
    setTitle("")
    setRating("")
    setDes("")

  }

  function Update(id) {
    const updateList = movie.map((item) => item.id == id ? { ...item, title, des, rating: Number(rating) } : item)
    localStorage.setItem("Movieapp", JSON.stringify(updateList))
    setMoive(updateList)
  }


  return (
    <>
      <div className='bg-danger p-2'>
        <Link to="/" className='btn btn-warning '>Back</Link>
      </div>
      <div className='border p-3 mx-auto my-5 rounded bg-warning' style={{ height: "300px", width: "300px" }}>

        <form onSubmit={handleData}>
          <div className="form-floating mb-3">
            <input type="text" className="form-control" id="floatingInput"
              placeholder="name@example.com" onChange={(e) => setTitle(e.target.value)} value={title} />
            <label HtmlFor="floatingInput">Title</label>
          </div>
          <div className="form-floating mb-3">
            <input type="text" className="form-control" id="floatingPassword"  onChange={(e) => setDes(e.target.value)} value={des} placeholder="Password" />
            <label HtmlFor="floatingPassword">Description</label>
          </div>
          <div className="form-floating mb-3">
            <input type="text" className="form-control"  onChange={(e) => setRating(e.target.value)} id="floatingPassword" placeholder="Password" value={rating} />
            <label HtmlFor="floatingPassword">Rating</label>
          </div>

          <button type='submit' className='btn btn-success w-100'>{id ? "Update Movie" : "ADD New Movie"}</button>
        </form>
      </div>
    </>
  )
}

export default CreateMovie
