import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import UserList from "./components/UserList";

// <<<<<<<<<< --------------------------Start of the conditional -------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>
// const ValidPassword = () => <h1>Valid Password</h1>;
// const InvalidPassword = () => <h1>Invalid Password</h1>;
// const Password = ({isValid}) =>  isValid ? <ValidPassword /> : <InvalidPassword />

// const App = () => {
//   return (
//     <section>
//       <Password isValid={true}></Password>
//     </section>
//   );
// };
// <<<<<<<<<< --------------------------End of the conditional -------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>

// const App = () => {
//   return (
//     <User
//       name="ruchita"
//       age={22}
//       isMarried={true}
//       hobbies={["coding", "reading"]}
//     />
//   );
// };
// const User = ({name , age , isMarried , hobbies}) => {

//   return (
//     <section>
//       <h1>Name : {name}</h1>
//       <h2>Age : {age}</h2>
//       <h3>is Married : {isMarried}</h3>
//       <h4>Hobbies : {hobbies   }</h4>
//     </section>
//   );
// };

import React from "react";

import { FaCartShopping } from "react-icons/fa6";


const Cart = () => {
  const items = [" a", "b", "c"];
  return (
    <div>
      <h1>Cart <FaCartShopping />
</h1>
      {items.length > 0 && <h2>your have {items.length} items in your cart</h2>}
      <ul>
        <h4>Products</h4>
        {items.map(item =>(
          <li key={Math.random}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const App = () => {
  return <Cart />;
};
export default App;
