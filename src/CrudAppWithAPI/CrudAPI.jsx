import axios from "axios";
import React, { useEffect, useState } from "react";

const CrudAPI = () => {
  const [input, setinput] = useState({
    firstName: "",
    lastName: "",
    age: "",
  });
  const [users, setUsers] = useState([]);
  const [userData, setUserData] = useState({});

  const [page, setPage] = useState(0);
  const [rowPerPage, setRowPerPage] = useState(5);

  const handleonChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setinput({
      ...input,
      [name]: value,
    });
  };

  const addUserData = (e) => {
    e.preventDefault();
    fetch("https://dummyjson.com/users/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    })
      .then((res) => res.json())
      .then((dt) => console.log(dt));
    fetchUserData();
  };

  const fetchUserData = async () => {
    let result = await axios.get(`https://dummyjson.com/users?limit=${rowPerPage}&skip=${rowPerPage*page}`);
    setUsers(result.data.users);
    setUserData(result.data);
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const handleRowPerPage =(e)=>{
    setRowPerPage(Number(e.target.value))

  }

  useEffect(()=>{
    fetchUserData();
  },[page,rowPerPage])

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header">
          <h5>Crud app with API</h5>
        </div>
        <div className="card-body">
          <form className="row g-3">
            <div className="col-md-5">
              <label htmlFor="inputCity" className="form-label">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                className="form-control"
                id="inputCity"
                onChange={handleonChange}
              />
            </div>
            <div className="col-md-5">
              <label htmlFor="inputState" className="form-label">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                className="form-control"
                id="inputCity"
                onChange={handleonChange}
              />
            </div>
            <div className="col-md-2">
              <label htmlFor="inputZip" className="form-label">
                age
              </label>
              <input
                type="number"
                name="age"
                className="form-control"
                id="inputCity"
                onChange={handleonChange}
              />
            </div>

            <div className="col-12">
              <button onClick={addUserData} className="btn btn-primary">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="card mt-3 shadow">
        <div className="card-header d-flex justify-content-between">
          <div className="row g-3">
            <div className="col-md-4">
              <h5>Users {userData?.total}</h5>
            </div>
            <div className="col-md-8">
              <input
                type="text"
                name="firstName"
                className="form-control"
                id="inputCity"
                onChange={handleonChange}
                placeholder="Search By Name"
              />
            </div>
          </div>
        </div>
        <div className="card-body">
          <table className="table table-striped ">
            <thead>
              <tr>
                <th scope="col">No.</th>
                <th scope="col">First Name</th>
                <th scope="col">Last Name</th>
                <th scope="col">Age</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users &&
                users.map((user) => (
                  <tr>
                    <th scope="row">{user.id}</th>
                    <td>{user.firstName}</td>
                    <td>{user.lastName}</td>
                    <td>{user.age}</td>
                    <td>
                      <i className="fa-solid fa-pen-to-square text-primary"></i>
                      <i className="fa-solid fa-trash mx-2 text-danger"></i>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          <nav aria-label="...">
            <ul class="pagination">
              <li class="page-item">
                <select id="inputState" class="form-select" onChange={handleRowPerPage}>
                  <option value={"5"}>5</option>
                  <option value={"15"}>15</option>
                  <option value={"20"}>20</option>
                  <option value={"50"}>50</option>
                  <option value={"100"}>100</option>
                </select>
              </li>
              <li class="page-item disabled" onClick={()=>setPage(page-1)}>
                <span class="page-link">Previous</span>
              </li>
              <li class="page-item">
                <a class="page-link" href="#">
                  1
                </a>
              </li>
              <li class="page-item active" aria-current="page">
                <span class="page-link">2</span>
              </li>
              <li class="page-item">
                <a class="page-link" href="#">
                  3
                </a>
              </li>
              <li class="page-item">
                <button class="page-link" onClick={()=>setPage(page+1)}>
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default CrudAPI;
