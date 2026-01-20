export const toggleComment = async ({ postId, userId }) => {
  const apiUrl = import.meta.env.VITE_API_URL_POST;
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${apiUrl}/comment`, {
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

export const getCommentCount = async ({ postId }) => {
  const apiUrl = import.meta.env.VITE_API_URL_POST;

  const response = await fetch(`${apiUrl}/${postId}/comment`);

  const data = await response.json();
  // console.log("responser count", data);
  return data;
};
