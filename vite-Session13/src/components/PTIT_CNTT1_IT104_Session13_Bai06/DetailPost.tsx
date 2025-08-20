type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type PropsType = {
  post: Post;
};

function DetailPost({ post }: PropsType) {
  return (
    <div style={{ lineHeight: "1.8", marginBottom: "20px" }}>
      <p>
        <strong>Id:</strong> {post.id}
      </p>
      <p>
        <strong>Title:</strong> {post.title}
      </p>
      <p>
        <strong>Content:</strong> {post.content}
      </p>
      <p>
        <strong>Author:</strong> {post.author}
      </p>
      <hr />
    </div>
  );
}

export default DetailPost;
