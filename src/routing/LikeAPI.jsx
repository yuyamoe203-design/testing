export const toggleLike = async ({ postId, userId }) => {
  const apiUrl = import.meta.env.VITE_API_URL_POST;
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${apiUrl}/like`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ postId, userId }),
    });

    const data = await response.json();

    console.log("Create post response:", data);
    return data;
  } catch (error) {
    console.log("Create post error:", error);
  }
};

// export const getLikeState = async ({ userId }) => {
//   const apiUrl = import.meta.env.VITE_API_URL_POST;

//   try {
//     const response = await fetch(`${apiUrl}?userId=${userId}`);
//     const data = await response.json();

//     return data.data;
//   } catch (error) {
//     console.log("Create post error:", error);
//   }
// };

// export const getLikeByUser = async ({ userId }) => {
//   const apiUrl = import.meta.env.VITE_API_URL_POST;
//   console.log("user", userId);
//   const response = await fetch(`${apiUrl}/user/${userId}/like`);
//   const data = await response.json();
//   console.log("responser like", data);
//   return data;
// };

export const getLikeCount = async ({ postId }) => {
  const apiUrl = import.meta.env.VITE_API_URL_POST;

  const response = await fetch(`${apiUrl}/${postId}/like`);

  const data = await response.json();
  // console.log("responser count", data);
  return data;
};
