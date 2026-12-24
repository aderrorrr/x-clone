import { useState } from "react";

export type Profile = {
  name: string;
  handle: string;
  bio: string;
  following: string[];
};
const suggestions = ["codingclub", "grok", "technews"];

export default function Onboarding({
  onDone,
}: {
  onDone: (p: Profile) => void;
}) {
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [bio, setBio] = useState("");
  const [following, setFollowing] = useState<string[]>([]);

  function toggle(h: string) {
    setFollowing(
      following.includes(h)
        ? following.filter((x) => x !== h)
        : [...following, h],
    );
  }

  return (
    <div className="login">
      <h2>Set up your profile</h2>
      <input
        placeholder="Display name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Handle"
        value={handle}
        onChange={(e) =>
          setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))
        }
      />
      <input
        placeholder="Bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />
      {suggestions.map((h) => (
        <button key={h} onClick={() => toggle(h)}>
          @{h} {following.includes(h) ? "✓ Following" : "Follow"}
        </button>
      ))}
      <button
        disabled={!name.trim() || !handle}
        onClick={() => onDone({ name: name.trim(), handle, bio, following })}
      >
        Continue
      </button>
    </div>
  );
}
