import { Suspense } from "react";
import "./App.css";
import Users from "./Users";

const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users")
.then(res => res.json());


function App() {
 
  return (
    <>
      <Suspense fallback={<h3>Loading Users...</h3>}>
        <Users fetchUsers={fetchUsers} />
      </Suspense>
      <section id="center"></section>
    </>
  );
}

export default App;
