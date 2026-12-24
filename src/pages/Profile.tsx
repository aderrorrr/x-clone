import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";
import PostCard, { type Post } from "../components/PostCard";

type User = {
  id: number;
  name: string;
  handle: string;
  bio: string;
  following: number;
  followers: number;
  isFollowing: boolean;
  isMe: boolean;
  posts: Post[];
};

export default function Profile({
  onLike,
}: {
  onLike: (id: number) => Promise<void>;
}) {
  const { handle } = useParams();
  const [user, setUser] = useState<User | null>(null);

  function load() {
    api(`/users/${handle}`)
      .then(setUser)
      .catch((e) => alert(e.message));
  }
  useEffect(() => {
    load();
  }, [handle]);

  if (!user) return <p>Loading...</p>;

  return (
    <>
      <h2>{user.name}</h2>
      <p>@{user.handle}</p>
      <p>{user.bio}</p>
      <p>
        {user.following} Following · {user.followers} Followers
      </p>
      {!user.isMe && (
        <button
          onClick={() => api(`/users/${user.id}/follow`, "POST").then(load)}
        >
          {user.isFollowing ? "Unfollow" : "Follow"}
        </button>
      )}
      {user.posts.map((p) => (
        <PostCard key={p.id} post={p} onLike={() => onLike(p.id).then(load)} />
      ))}
    </>
  );
}
