import React, { useState } from 'react'
import imageUser from "./assets/Ellipse 1 (3).png"
const Table2 = () => {
  let [users2,setUsers ] = useState([
    {
      id:1,
      avatar:imageUser,
      name:"Jons Jonson",
      title:"Product Design Track",
      desc:"I choose product design because i love seeing beautiful interfaces and to be able to solve user’s problems.",
      contact:"Contact"
    },
    {
      id:2,
      avatar:imageUser,
      name:"Make Jordan",
      title:"Product Design Track",
      desc:"I choose product design because i love seeing beautiful interfaces and to be able to solve user’s problems.",
      contact:"Contact"
    },
    {
      id:3,
      avatar:imageUser,
      name:"Alison Baker",
      title:"Product Design Track",
      desc:"I choose product design because i love seeing beautiful interfaces and to be able to solve user’s problems.",
      contact:"Contact"
    },
  ])
  let [inpName, setInpName] = useState("")
  let [inpAvatar, setInpAvatar] = useState("")
  let [inpTitle, setInpTitle] = useState("")
  let [inpDesc, setInpDesc] = useState("")
  let [inpContac, setInpContact] = useState("")
  function deleteUser(id){
    setUsers(users2.filter((el) => el.id != id))
    console.log(users2);
  }

  function addNewUser() {
    let newUser = {
      id:Date.now(),
      avatar:inpAvatar,
      name:inpName,
      title:inpTitle,
      desc:inpDesc,
      contact:inpContac
    }
    setUsers([...users2, newUser])
    setInpAvatar("")
    setInpName("")
    setInpTitle("")
    setInpDesc("")
    setInpContact("")
  }
  return (
    <>
    <div>
      <input onChange={(event) => setInpAvatar(event.target.value)} placeholder='   Image...' value={inpAvatar} className='border relative top-[100px] h-[33px] rounded-lg w-[250px] left-[200px]' type="text" name="" id="" />
      <input onChange={(event) => setInpName(event.target.value)} placeholder='   Name...' value={inpName} className='border relative top-[100px] h-[33px] rounded-lg w-[250px] left-[200px] ml-[20px]' type="text" name="" id="" />
    </div>
    <div>
      <input onChange={(event) => setInpTitle(event.target.value)} placeholder='   Title...' value={inpTitle} className='border relative top-[100px] w-[250px] h-[33px] rounded-lg left-[200px] mt-[20px]' type="text" name="" id="" />
      <input onChange={(event) => setInpDesc(event.target.value)} placeholder='   Description...' value={inpDesc} className='border relative top-[100px] w-[250px] h-[33px] rounded-lg left-[200px] mt-[20px] ml-[20px]' type="text" name="" id="" /> <br />
      <input onChange={(event) => setInpContact(event.target.value)} placeholder='   Contact..' value={inpContac} className='border relative top-[100px] w-[250px] h-[33px] rounded-lg left-[310px] mt-[20px] ml-[20px]' type="text" name="" id="" />
    </div>
    <button onClick={addNewUser} className='py-[8px] px-[40px] lg:ml-[877px] mt-[50px] mb-[30px]' style={{backgroundColor:"rgb(0, 173, 182)", borderRadius:"10px"}}>Create new User</button>
    <div className='flex justify-center gap-[30px] text-center flex-wrap'>
    {users2.map((user) => {
      return <div key={user.id} className='w-[320px] py-[15px] px-[10px] mt-[40px]' style={{backgroundColor:"#FFF9F9", borderRadius:"20px", boxShadow:"0px 0px 5px 2px gray"}}> 
        <img className='w-[140px] lg:ml-[80px]' src={user.avatar} />
        <h1 className='text-[30px] font-bold mt-[10px] mb-[10px] '>{user.name}</h1>
        <p style={{color:"#D97961", fontSize:"20px", fontWeight:"bold", marginBottom:"10px"}}>{user.title}</p>
        <p>{user.desc}</p>
        <p className='text-[23px] font-[600] mt-[16px]'>{user.contact}</p>

        <button className='w-[120px] mt-[20px] h-[35px]' style={{backgroundColor:"#9487D9"}}>Edite profile</button>
        <button className='w-[120px] mt-[20px] h-[35px] ml-[20px]' style={{backgroundColor:"#D97961"}} onClick={()=> deleteUser(user.id)}>Delete User </button>
      </div>
    })}
    </div>
    </>
  )
}

export default Table2