import "./App.css";
import { useState, useEffect } from "react";

function CrudApp() {
  const [data, setdata] = useState([]);
  const [firstname, setfirstname] = useState(null);
  const [lastname, setlastname] = useState(null);
  const [age, setage] = useState(null);
  const [Id, setId] = useState(0);
  const [isUpdate, setisUpdate] = useState(false);
  const [isclear, setisclear] = useState(false);

  useEffect(() => {

    console.log("sdfsdfgdfONE");
  }, []);
  useEffect(() => {
    console.log("sdfsdfgdfTWO");
    // localStorage.setItem("mydata", JSON.stringify(employeedata));
    // setdata(employeedata);
  }, []);
  const handleEdit = (id) => {
    const dt = data.filter((item) => item.id === id);
    if (dt !== undefined) {
      setId(id);      
      setfirstname(dt[0].firstname);
      setlastname(dt[0].lastname);
      setage(dt[0].age);
      setisUpdate(true);
    }    
    console.log(id);
  };

  const handleDelete = (id) => {
    if (id > 0) {
      if (window.confirm("Are you sure to delete this item?")) {
        // function check(item) {
        //   return item.id !== id;
        // }
        const delet = data.filter((item) => item.id !== id);
        setdata(delet);
        setDataInLocalStorage(delet);
      }
    }
    console.log(id > 0);
    
  };
  const handleSave = (e) => {
    let error = "";
    if (firstname === "") error += "firstname is required,";
    <br />;
    if (lastname === "") error += "lastname is required,";
    <br />;

    if (age <= 0) error += "age is required,";
    if (error === "") {
      e.preventDefault();
      const newobj = {
        id: Math.floor(Math.random() * 10000000000),
        firstname: firstname,
        lastname: lastname,
        age: age,
      };
      setdata((prev) => [...prev, newobj]);
      setDataInLocalStorage([...data, newobj]);
    } else {
      alert(error);
    }
    
  };
//   updata localStorage when the data changes.............................................
  function setDataInLocalStorage(myData) {
    localStorage.setItem("mydata", JSON.stringify(myData));
  }
//   load data localstorage when data mount.....................................................
  useEffect(() => {
    setdata(localStorage.getItem("mydata") ? JSON.parse(localStorage.getItem("mydata")): []);
  }, [data]);
  const handleUpdate = () => {
    const index = data
      .map((item) => {
        return item.id;
      })
      .indexOf(Id);
    const dt = [...data];
    dt[index].firstname = firstname;
    dt[index].lastname = lastname;
    dt[index].age = age;
    setdata(dt);
    handleClear();
  };

  const handleClear = () => {
    setId(0);
    setfirstname("");
    setlastname("");
    setage("");
    setisUpdate(true);
    setisclear(true)
  };
  return (
    <form className="container my-4">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "row",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <label>Firstname: </label>
            <input
              type="text"
              placeholder="Enter your firstname"
              className="form-control"
              value={firstname}
              onChange={(e) => setfirstname(e.target.value)}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <label>Lastname: </label>
            <input
              type="text"
              placeholder="Enter your Lastname"
              className="form-control"
              value={lastname}
              onChange={(e) => setlastname(e.target.value)}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <label>Age: </label>
            <input
              type="number"
              placeholder="Enter your Age"
              className="form-control"
              value={age}
              onChange={(e) => setage(e.target.value)}
            />
          </div>
        </div>
        {!isUpdate || isclear ? (
          <button
            type="button"
            className="btn btn-primary mx-3 "
            onClick={(e) => handleSave(e)}
          >
            Save
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary mx-3 "
            onClick={() => handleUpdate()}
          >
            Update
          </button>
        )}
        <button
          type="button"
          className="btn btn-danger "
          onClick={() => handleClear()}
        >
          Clear
        </button>
      </div>
      <table className="table table-hover">
        <thead>
          <tr>
            <td>Sr.no</td>
            <td>id</td>
            <td>Firstname</td>
            <td>Lastname</td>
            <td>Age</td>
            <td>Actions</td>
          </tr>
        </thead>
        <tbody>
          {
            data.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.id}</td>
                  <td>{item.firstname}</td>
                  <td>{item.lastname}</td>
                  <td>{item.age}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-primary "
                      onClick={() => handleEdit(item.id)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger mx-3"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </form>
  );
}

export default CrudApp;
