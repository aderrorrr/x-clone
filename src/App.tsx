import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import "./App.css";
import PostCard from "./components/PostCard";
import Composer from "./components/Composer";
import Login from "./pages/Login";
import Onboarding, { type Profile as ProfileData } from "./pages/Onboarding";
import { useEffect, useState } from "react"; // replaces the old useState import
import { type Post } from "./components/PostCard";
import { api } from "./api";
import Thread from "./pages/Thread";
import Profile from "./pages/Profile";

export default function App() {
  const [user, setUser] = useState("");
  const [profile, setProfile] = useState<ProfileData | null>(null);

  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (profile)
      api("/posts/feed")
        .then(setPosts)
        .catch((e) => alert(e.message));
  }, [profile]);

  async function saveProfile(p: ProfileData) {
    try {
      await api("/users/onboarding", "PUT", p);
      setProfile(p);
    } catch (e) {
      alert((e as Error).message);
    }
  }

  async function addPost(text: string) {
    try {
      const post = await api("/posts", "POST", { text });
      setPosts((old) => [post, ...old]);
    } catch (e) {
      alert((e as Error).message);
    }
  }

  async function like(id: number) {
    try {
      const updated = await api(`/posts/${id}/like`, "POST");
      setPosts((old) => old.map((p) => (p.id === id ? updated : p)));
    } catch (e) {
      alert((e as Error).message);
    }
  }
  if (!user) return <Login onLogin={setUser} />;
  if (!profile) return <Onboarding onDone={saveProfile} />;
  return (
    <BrowserRouter>
      <div className="layout">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to={`/profile/${profile.handle}`}>Profile</Link>
        </nav>
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <h2>Home</h2>
                  <Composer onPost={addPost} />
                  {posts.map((p) => (
                    <PostCard key={p.id} post={p} onLike={() => like(p.id)} />
                  ))}
                </>
              }
            />
            <Route path="/explore" element={<h2>Explore</h2>} />
            <Route path="/post/:id" element={<Thread onLike={like} />} />
            <Route
              path="/profile/:handle"
              element={<Profile onLike={like} />}
            />
          </Routes>
        </main>
        <aside>What's happening</aside>
      </div>
    </BrowserRouter>
  );
}
