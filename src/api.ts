export async function api(path: string, method = "GET", body?: object) {
  const res = await fetch("http://localhost:5000/api" + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      "x-user-id": localStorage.getItem("userId") || "",
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}