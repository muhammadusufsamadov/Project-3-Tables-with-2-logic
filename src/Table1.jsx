import React, { useState } from 'react'
import imageUser from "./assets/Avatars.png"
import imageEdit from "./assets/edit.png"
import imageDelete from "./assets/6861362 1.png"
const Table1 = () => {
    let [users, setUsers] = useState([
        {
            id: 1,
            name:"Bessie Cooper",
            company: "IBM",
            avatar:imageUser,
            age:21,
        },
        {
            id: 2,
            name:"Wade Warren",
            company: "L'Oréal",
            avatar:imageUser,
            age:20,
        }
    ])
let [inpName, setInpName] = useState("")
let [inpCompany, setInpCompany] = useState("")
let [inpAvatar, setInpAvatar] = useState("")
let [inpAge, setInpAge] = useState("")

    //delete;
    function deleteUser(id){
        setUsers(users.filter((user) => user.id != id))
        console.log(users);
    }
    //add;
function addNewUser(){
    let newAddUser = {
        id:Date.now(),
        name:inpName,
        company:inpCompany,
        avatar:inpAvatar,
        age:inpAge
    }
    setUsers([...users, newAddUser])
    setInpName("")
    setInpAge("")
    setInpCompany("")
    setInpAvatar("")
}
  return (
      <div >
        <div className='lg:ml-[500px]'>
        <button  style={{backgroundColor:"rgb(81, 139, 255)", borderRadius:"10px", padding:"6px 20px", color:"white"}} onClick={addNewUser} className='ml-[100px]'>Add new User</button> <br />
       <input value={inpName} onChange={(event) => setInpName(event.target.value)}    className=' mt-[20px] w-[300px] h-[35px] rounded-[10px] border-solid border-[1px]' style={{border:"1px solid blue"}} type="text" name="" id="" /> <br />
       <input value={inpCompany} onChange={(event) => setInpCompany(event.target.value)} className=' mt-[20px] w-[300px] h-[35px] rounded-[10px] border-solid border-[1px]' style={{border:"1px solid blue"}} type="text" name="" id="" /> <br />
       <input value={inpAvatar} onChange={(event) => setInpAvatar(event.target.value)}  className=' mt-[20px] w-[300px] h-[35px] rounded-[10px] border-solid border-[1px]' style={{border:"1px solid blue"}} type="text" name="" id="" /> <br />
       <input value={inpAge} onChange={(event) => setInpAge(event.target.value)}     className=' mt-[20px] w-[300px] h-[35px] rounded-[10px] border-solid border-[1px]' style={{border:"1px solid blue"}} type="text" name="" id="" /> 
        </div>
        <p className='text-center mt-[30px] mb-[40px] text-[45px] font-[700]' style={{fontFamily:"monospace"}} >Easy <span style={{color:"#357860"}}>table component</span> </p>
         <table className=' w-[80%] m-[auto] text-center'>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Company</th>
                    <th>User</th>
                    <th>Age</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => {
                    return <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.company}</td>
                        <td><img className='w-[70px] h-[70px]' style={{borderRadius:"50%"}} src={user.avatar} alt="" /></td>
                        <td>{user.age}</td>
                        <td className='flex gap-[20px]'>
                        <img  src={imageEdit} alt="" /> 
                        <img onClick={()=> deleteUser(user.id)} src={imageDelete} alt="" />
                        </td>
                    </tr>
                })}
            </tbody>
         </table>
        </div>
  )
}

export default Table1