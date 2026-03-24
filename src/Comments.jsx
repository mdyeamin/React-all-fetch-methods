import { use } from "react";
import Comment from "./Comment";

const Comments = ({commentsPromise}) => {
    const comments = use(commentsPromise);

    
  return (
    <div
      style={{
        border: "1px solid red",
        borderRadius: "20px",
      }}
    >
      <h1>Comment: {comments.length} but showed {comments.slice(50,55).length}</h1>
      {
        comments.slice(50,55).map(comment=>(<Comment key={comment.id} comment={comment}/>))
      }
    </div>
  );
};

export default Comments;
