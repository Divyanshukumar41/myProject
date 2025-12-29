import React, { useState, useEffect } from "react";

const CrudFinalProject = () => {
  // /single state object to hold multiple input
  const [input, setinput] = useState({
    firstname: "",
    lastname: "",
    age: "",
  });
  // console.log(input);
  
  const [data, setdata] = useState([]);
  // const [update, setUpdate] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editedId, setEditedId] = useState("");
  // const [isEdit, setisEdit] = useState(null);
  // /handle multiple inpute value in one function
  const handlechange = (e) => {
    const { name, value } = e.target; //object destructuring
    console.log({
      ...input,
      [name]: value, //dynamically updating based on input name
    })
    setinput({
      ...input,
      [name]: value, //dynamically updating based on input name
    });
    console.log(name, value);
  };
  // save data on UI to onclick button
  const handleUpdate = (e) => {
    e.preventDefault();
      const newObj = {
        id: editedId,
        firstname: input.firstname,
        lastname: input.lastname,
        age: input.age,
      };
      let result = data.map((val) => {
        if (val.id === newObj.id) {
          val.id = newObj.id;
          val.firstname = newObj.firstname;
          val.lastname = newObj.lastname;
          val.age = newObj.age;
        }
        return val;
      });
      setdata(result);
      setdatainlocalstorage(result);
      setinput({
        firstname: "",
        lastname: "",
        age: "",
      });
      setIsEdit(false);
      setEditedId("");
  };
  const handleSave = (e) => {
    e.preventDefault();
    const newObj = {
      id: Math.floor(Math.random() * 100000000),
      firstname: input.firstname,
      lastname: input.lastname,
      age: input.age,   
    };


    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newObj)
    })
    .then(res => res.json())
    .then(console.log);

    setinput({
      firstname: "",
      lastname: "",
      age: "",
    });
  };
  // All input data store in local storage
  // step----1
  // we will setData in storage
  function setdatainlocalstorage(MyData) {
    localStorage.setItem("MyData", JSON.stringify(MyData));
  }
  // get input data from localstorage
  useEffect(() => {
    if (localStorage.getItem("MyData")) {
      const locstore = localStorage.getItem("MyData");
      setdata(JSON.parse(locstore));
    } else {
      setdata([]);
    }
    // console.log(locstore,typeof locstore);
    // setdata(JSON.parse(locstore));
  }, []);

  const deleteItems = (id) => {
    if (window.confirm("Are you sure delete this item")) {
      // console.log(id);
      const deleteBtn = data.filter((value) => value.id !== id);
      console.log(deleteBtn);
      setdata(deleteBtn);
      setdatainlocalstorage(deleteBtn);
    } else {
    }
  };
  const EditItems = (id) => {
    setIsEdit(true);
    setEditedId(id);
    const Editdata = data.find((item) => item.id === id);
    setinput({
      firstname: Editdata.firstname,
      lastname: Editdata.lastname,
      age: Editdata.age,
    });
  };

  // console.log(input,"This is Inpute")
  return (
    <div className="container my-4">
      <h2>React Form Example with Multiple Inputs</h2>
      <form>
        {/* input---------1 */}
        <label>Firstname</label>
        <input
          type="text"
          value={input.firstname}
          onChange={handlechange}
          name="firstname"
        />
        {/* input---------2*/}
        <label>Lastname</label>
        <input
          type="text"
          value={input.lastname}
          onChange={handlechange}
          name="lastname"
        />
        {/* input---------3 */}
        <label>Age</label>
        <input
          type="number"
          value={input.age}
          onChange={handlechange}
          name="age"
        />
        {isEdit ? (
          <button className="btn btn-primary mx-4" onClick={handleUpdate}>
            Update
          </button>
        ) : (
          <button className="btn btn-primary " onClick={handleSave}>
            Save
          </button>
        )}
      </form>
      <div>
        <table className="table">
          <thead className="table">
            <tr>
              <td>No.</td>
              <td>Id No.</td>
              <td>Username</td>
              <td>Lastname</td>
              <td>age</td>
              <td>Actions.</td>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(data) &&
              data.map((item, index) => {
                return (
                  <tr key={index + 1}>
                    <td>{index + 1}</td>
                    <td>{item.id}</td>
                    <td>{item.firstname}</td>
                    <td>{item.lastname}</td>
                    <td>{item.age}</td>
                    <button
                      className="btn btn-primary"
                      onClick={() => EditItems(item.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => deleteItems(item.id)}
                    >
                      Delete
                    </button>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CrudFinalProject;
