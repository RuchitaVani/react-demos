import React from "react";

const UserList = () => {
  const users = [
    { id: 1, name: "Abc", age: 25 },
    { id: 1, name: "edfdsfd", age: 35 },
    { id: 1, name: "fdsj", age: 45 },
  ];
  return <div>{users.map((user) => (
    <div key={user.id}>
        <h1>Name : {user.name}</h1>
        <h1>Age : {user.age}</h1>
         </div>
  ))}</div>;
};

export default UserList;
