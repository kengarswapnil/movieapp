import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { themeContext } from "../context/ThemeProvider";
import { FaToggleOff } from "react-icons/fa";
import { FaToggleOn } from "react-icons/fa";

const MoveList = ({movie}) => {
  const getStars = (rating) => {
    const starCount = Math.floor(rating / 2);
    return "⭐".repeat(starCount);
  };

  const {theme ,Toggle} = useContext(themeContext)

  return (
    <>
      <div className={`d-flex justify-content-between  p-2 fixed-top ${theme ==='light' ? 'bg-danger':'bg-dark text-light'} `}>
        <h3 className="text-light">MovieApp</h3>
        <div>
        <button onClick={Toggle} className={`btn ${theme === 'light' ? 'btn-danger':'btn-dark' }  me-3`}>{theme === 'light' ? <FaToggleOn/> :<FaToggleOff/>}</button>
        <Link to="/create" className="btn btn-success">
          Add Moive
        </Link>
        </div>
      </div>

      <div className={`container Custom  `}>
        <table className="table border mt-4">
          <thead>
            <tr>
              <th scope="col">Sr</th>
              <th scope="col"></th>
              <th scope="col">Title</th>
              <th scope="col">Description</th>
              <th scope="col">Rating</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {movie.map((m, i) => (
              <tr key={m.id}>
                <th scope="row">{i + 1}</th>
                <td><img src={m.img} className="customImg" alt="" /></td>
                <td>{m.title}</td>
                <td>{ m.description||m.des}</td>
                <td>{getStars(m.rating)}</td>
                <td>
                  <Link
                    to={`/movie/${m.id}`}
                    className="btn btn-warning"
                  >
                    Explore
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default MoveList;
