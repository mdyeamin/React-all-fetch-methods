import { Suspense } from "react";
import "./App.css";
import Users from "./Users";
import Friends from "./Friends";
import Comments from "./Comments";
import Albums from "./Albums";

const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json(),
);

const fetchFriends = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = res.json();
  return data;
};

const fetchComments = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/comments");
  return response.json();
};

function App() {
  const friendsPromise = fetchFriends();
  const commentsPromise = fetchComments();
  return (
    <>
      <Suspense fallback={<h3>Loading Users...</h3>}>
        <Users fetchUsers={fetchUsers} />
      </Suspense>
      <Suspense fallback={<h3> Loading Friends...</h3>}>
        <Friends friendsPromise={friendsPromise} />
      </Suspense>
      <Suspense fallback={<h3>Comments are coming...</h3>}>
        <Comments commentsPromise={commentsPromise} />
      </Suspense>
      <Albums />
      <section id="center"></section>
    </>
  );
}

export default App;
