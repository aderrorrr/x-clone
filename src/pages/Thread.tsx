import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";
import PostCard, { type Post } from "../components/PostCard";
import Composer from "../components/Composer";

export default function Thread({
  onLike,
}: {
  onLike: (id: number) => Promise<void>;
}) {
  const { id } = useParams();
  const [data, setData] = useState<{ post: Post; replies: Post[] } | null>(
    null,
  );

  function load() {
    api(`/posts/${id}`)
      .then(setData)
      .catch((e) => alert(e.message));
  }
  useEffect(() => {
    load();
  }, [id]);

  if (!data) return <p>Loading...</p>;

  const card = (p: Post) => (
    <PostCard key={p.id} post={p} onLike={() => onLike(p.id).then(load)} />
  );

  return (
    <>
      {card(data.post)}
      <Composer
        onPost={(text) =>
          api(`/posts/${id}/reply`, "POST", { text })
            .then(load)
            .catch((e) => alert(e.message))
        }
      />
      {data.replies.map(card)}
    </>
  );
}
