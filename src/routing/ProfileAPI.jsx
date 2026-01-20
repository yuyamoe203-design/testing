export const updateProfile = async ({ preview }) => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3003/profile/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      image: preview, // store this in DB
    }),
  });
  const data = await res.json();
  console.log(data.data);
};
