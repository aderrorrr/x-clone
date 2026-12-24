import { useState } from "react";

export default function Composer({
  onPost,
}: {
  onPost: (text: string) => void;
}) {
  const [text, setText] = useState("");
  const left = 280 - text.length;

  function submit() {
    onPost(text.trim());
    setText("");
  }

  return (
    <div className="composer">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What's happening?"
      />
      <span>{left}</span>
      <button onClick={submit} disabled={!text.trim() || left < 0}>
        Post
      </button>
    </div>
  );
}
