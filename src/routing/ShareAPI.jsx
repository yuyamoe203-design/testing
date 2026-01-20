export const toggleShare = async ({ postId, userId }) => {
  const apiUrl = import.meta.env.VITE_API_URL_POST;
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${apiUrl}/share`, {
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

export const getShareCount = async ({ postId }) => {
  const apiUrl = import.meta.env.VITE_API_URL_POST;

  const response = await fetch(`${apiUrl}/${postId}/share`);

  const data = await response.json();
  // console.log("responser count", data);
  return data;
};
