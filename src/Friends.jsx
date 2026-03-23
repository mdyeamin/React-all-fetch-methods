import { use } from "react";

const Friends = ({friendsPromise}) => {
    const friends = use(friendsPromise)
    console.log(friends);
    
    return (
        <div style={
        {
            border: "1px solid red",
            borderRadius: "20px"

        }
        }>
            <h1>Friends : {friends.length} but shoed {friends.slice(0,5).length}</h1>
        {friends.slice(0,5).map((user) => (
          <h3 key={user.id}> {  user.name}</h3>)
        )}
        </div>
    );
};

export default Friends;