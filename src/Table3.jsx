import React, { useState } from "react";
import imageDelete from "./assets/images 3 (1).png"
import imageUser from "./assets/Avatars.png"
import imageEdit from "./assets/edit-icon-1024x1024-u3a8q4uh 3.png"
import imageAdd from "./assets/add-button-png-hi 1.png"
import "./App.css"
const Table3 = () => {
  let [users, setUsers] = useState([
    {
      id: 1,
      avatar: imageUser,
      name: "Ricky Crooks",
      email: "Malachi.Murray47@gmail.com",
      age: "20",
      status: "Unpaid",
      method: "PayPal",
    },
    {
      id: 2,
      avatar: imageUser,
      name: "Alfred Cronin",
      email: "Roscoe96@hotmail.com",
      age: "27",
      status: "Paid",
      method: "PayPal",
    },
    {
      id: 3,
      avatar: imageUser,
      name: "Salvatore Howe",
      email: "Krystina.Swaniawski@gmail.com",
      age: "28",
      status: "Paid",
      method: "PayPal",
    },
  ]);
  let [inpUser, setInpUser] = useState("");
  let [inpName, setInpName] = useState("");
  let [inpEmail, setInpEmail] = useState("");
  let [inpAge, setInpAge] = useState("");
  let [inpStatus, setInpStatus] = useState("");
  let [inpMethod, setInpMethod] = useState("");

  function deleteUser(id) {
    setUsers(users.filter((el) => el.id != id));
    console.log(users);
  }
  function addNewUser() {
    let newUser = {
      id: Date.now(),
      avatar: inpUser,
      name: inpName,
      email: inpEmail,
      age: inpAge,
      status: inpStatus,
      method: inpMethod,
    };
    setUsers([...users, newUser]);
    setInpUser("");
    setInpName("");
    setInpEmail("");
    setInpAge("");
    setInpStatus("");
    setInpMethod("");
  }

  return (
    <>
    <div>
      <input onChange={(event) => setInpUser(event.target.value)} placeholder='   Image...' value={inpUser} className='border relative top-[100px] h-[33px] rounded-lg  w-[250px] left-[200px]' type="text" name="" id="" />
      <input onChange={(event) => setInpName(event.target.value)} placeholder='   Name...' value={inpName} className='border relative top-[100px] h-[33px] rounded-lg   w-[250px] left-[200px] ml-[20px]' type="text" name="" id="" />
    </div>
    <div>
      <input onChange={(event) => setInpEmail(event.target.value)} placeholder='   Email...' value={inpEmail} className='border relative top-[100px] w-[250px] h-[33px] rounded-lg left-[200px] mt-[20px]' type="text" name="" id="" />
      <input onChange={(event) => setInpAge(event.target.value)} placeholder='   Age...' value={inpAge} className='border relative top-[100px] w-[250px] h-[33px] rounded-lg left-[200px] mt-[20px] ml-[20px]' type="text" name="" id="" /> <br />
      <input onChange={(event) => setInpStatus(event.target.value)} placeholder='   Status..' value={inpStatus} className='border relative top-[100px] w-[250px] h-[33px] rounded-lg left-[310px] mt-[20px] ml-[20px]' type="text" name="" id="" /> <br />
      <input onChange={(event) => setInpMethod(event.target.value)} placeholder='   Method..' value={inpMethod} className='border mb-[100px] relative top-[100px] w-[250px] h-[33px] rounded-lg left-[310px] mt-[20px] ml-[20px]' type="text" name="" id="" />
    </div>
    <img className="relative left-[880px] w-[100px] bottom-[100px]" onClick={addNewUser} src={imageAdd} alt="" />
      <table className="w-[70%] m-[auto] text-center">
        <thead>
          <tr>
            <th>User</th>
            <th>Age</th>
            <th>Status</th>
            <th>Method</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody >
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td><img className="w-[60px]" src={user.avatar} alt="" /></td>
                  {user.name}  <br />
                  {user.email}
                <td>{user.age}</td>
                <td>{user.status}</td>
                <td>{user.method}</td>
                <td className="flex">
                    <img className="ml-[45px]" src={imageDelete} onClick={()=> deleteUser(user.id)} alt="" />
                    <img className="ml-[25px]" src={imageEdit} alt="" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default Table3;
