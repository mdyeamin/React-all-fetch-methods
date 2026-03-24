const Comment = ({ comment }) => {
//   console.log(comment);

  const { name, body, email } = comment;
  return (
    <div
      style={{
        border: "1px solid red",
        borderRadius: "20px",
      }}
    >
      <h4>Name: {name} </h4>
      <h5>Email: {email}</h5>
      <p>Title: {body}</p>
    </div>
  );
};

export default Comment;
