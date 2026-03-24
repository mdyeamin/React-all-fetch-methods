import { use } from "react";

const Users = ({ fetchUsers }) => {
  const loadUser = use(fetchUsers);

  return (
    <div style={
        {
            border: "1px solid red",
            borderRadius: "20px"

        }
        }>
     <h1>Users : {loadUser.length} but showed {loadUser.slice(5).length}</h1>
        {loadUser.slice(5).map((user) => (
          <h3 key={user.id}> {  user.name}</h3>)
        )}
      
    </div>
  );
};

export default Users;
