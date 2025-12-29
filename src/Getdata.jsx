import React, {useState } from "react";

const Getdata = () => {
  const [data , setdata] = useState([]);
  const [state , setstate] = useState({
    name:'fdsh',
    email:'jgkhfg',
    password:'jfdkjlj',
  });
  const handlechange = (e) => {
    const name  = e.target.name;
    const value  = e.target.value;
    setstate({
      ...state,
      [name]:value
    })
    // console.log(state);  
  }
  const handlesubmit = (e) => {
    const newobject = {
      id:Math.floor(Math.random()*10000000),
      name: state.name,
      email:state.email,
      password:state.password
    }
    e.preventDefault();
    setdata((previous) => [...previous, newobject])
  }
  // const setdataloacalstorage = localStorage.setItem("Mydata" ,  )
  // console.log(setdataloacalstorage);
  
  return (
    <div>
      <form className="container my-5">
        <input
          type="text"
          name="name"
          placeholder="name"
          onChange={handlechange}
        />
        <input
          type="text"
          name="email"
          placeholder="email"
          onChange={handlechange}
        />
        <input
          type="password"
          name="password"
          placeholder="password"
          onChange={handlechange}
        />
        <button className="btn btn-primary mx-3" onClick={handlesubmit}>
          Submit
        </button>
      </form>
      <div>
        <table className="table container">
          <thead>
            <tr>
              <td>No</td>
              <td>Id</td>
              <td>Username</td>
              <td>Email</td>
              <td>password</td>
              <td>Actions</td>
            </tr>
          </thead>
          {data.map((val , index) => {
            return(
          <tbody key={index + 1}>
            <tr >
              <td>{index + 1}</td>
              <td>{val.id}</td>
              <td>{val.name}</td>
              <td>{val.email}</td>
              <td>{val.password}</td>
              <button className="btn btn-primary">Edit</button>
              <button className="btn btn-danger">Delete</button>
            </tr>
          </tbody>
          )})}
        </table>
      </div>
    </div>
  );
};

export default Getdata;
