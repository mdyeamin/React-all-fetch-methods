import { Suspense } from "react";
import "./App.css";
import Users from "./Users";
import Friends from "./Friends";

const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json(),
);

const fetchFriends = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
const data = res.json();
return data

};



function App() {
  const friendsPromise =  fetchFriends()
  return (
    <>
      <Suspense fallback={<h3>Loading Users...</h3>}>
        <Users fetchUsers={fetchUsers} />
      </Suspense>
      <Suspense fallback={<h3> Loading Friends</h3>}>
        <Friends friendsPromise={friendsPromise} />
      </Suspense>
      <section id="center"></section>
    </>
  );
}

export default App;
