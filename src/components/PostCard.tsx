import { Link } from "react-router-dom";
export type Post = {
  id: number;
  name: string;
  handle: string;
  text: string;
  likes: number;
  liked: boolean;
};

export default function PostCard({
  post,
  onLike,
}: {
  post: Post;
  onLike: () => void;
}) {
  return (
    <article className="post">
      <b>{post.name}</b> <span className="handle">@{post.handle}</span>
      <p>{post.text}</p>
      <button className={post.liked ? "liked" : ""} onClick={onLike}>
        ♥ {post.likes}
      </button>
      <Link to={`/post/${post.id}`}>💬 Reply</Link>
      <Link className="handle" to={`/profile/${post.handle}`}>
        @{post.handle}
      </Link>
    </article>
  );
}
