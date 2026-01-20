import toast from "react-hot-toast";

const apiUrl = import.meta.env.VITE_API_URL_POST;
const token = localStorage.getItem("token");
export const getAllPost = async ({ setPosts }) => {
  try {
    const userId = localStorage.getItem("UserId");
    const response = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    console.log(data.data);
    setPosts(data.data);

    localStorage.setItem("PostId", data.data[0]._id);
  } catch (error) {
    console.log("Fetch error:", error);
  }
};

// export const getAllPost = async ({ setPosts }) => {
//   try {
//     const userId = localStorage.getItem("UserId");
//     const response = await fetch(apiUrl);
//     const postData = await response.json();

//     // const likes = await getLikeByUser({ userId });
//     // console.log("likes", likes);
//     // const likesArray = Array.isArray(likes.data) ? likes.data : [];
//     // const likedSet = new Set(likesArray.map((like) => like.postId));

//     // const postsWithLikes = postData.data.map((post) => ({
//     //   ...post,
//     //   isLiked: likedSet.has(post._id),
//     // }));
//     console.log(postData);
//     setPosts(postData);
//   } catch (err) {
//     console.log("Fetch error:", err);
//   }
// };

export const createPost = async ({
  title,
  content,
  posts,
  file,
  setTitle,
  setContent,
  setPosts,
}) => {
  setTitle("");
  setContent("");
  const token = localStorage.getItem("token");
  if (!token) return console.log("No token found");

  const formData = new FormData();
  formData.append("title", title);
  formData.append("content", content);

  if (file) {
    formData.append("image", file); // name must match backend
  }

  try {
    const response = await fetch(`${apiUrl}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await response.json();
    setPosts([data?.data, ...posts]);
    toast.success("Post Create successful!");

    console.log("Create post response:", data);
  } catch (error) {
    console.log("Create post error:", error);
  }
};
