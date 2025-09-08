// src/pages/Posts.jsx
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [newPost, setNewPost] = useState({ title: "", content: "" });
  const { token, user } = useContext(AuthContext);
   const loggedInUser = user.id;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:1337/api/posts?populate=*");
        setPosts(res.data.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch posts. Please try again.");
      }
    };
    fetchPosts();
  }, []);


   // Handle new post submit
  const handleCreatePost = async () => {
    if (!newPost.title || !newPost.content) {
      setError("Title and Content are required");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:1337/api/posts",
        {
          data: {
            title: newPost.title,
            content: newPost.content,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, 
          },
        }
      );

      // Add the new post to state
      setPosts((prevPosts) => [...prevPosts, res.data.data]);
      setNewPost({ title: "", content: "" });
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to create post. Please try again.");
    }
  };


  const handleDeletePost = async (postId) => {
  try {
    await axios.delete(`http://localhost:1337/api/posts/${postId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // Remove deleted post from state
    setPosts((prevPosts) => prevPosts.filter((p) => p.documentId !== postId));
  } catch (err) {
    console.error(err);
    setError("Failed to delete post. Please try again.");
  }
};

  return (
    <div className="container mt-4">
      <h2>All Posts</h2>
      {error && <div className="alert alert-danger">{error}</div>}


 {/* Create Post Form */}
      <div className="card p-3 mb-4">
        <h5>Create New Post</h5>
        <input
          type="text"
          placeholder="Title"
          className="form-control mb-2"
          value={newPost.title}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
        />
        <textarea
          placeholder="Content"
          className="form-control mb-2"
          rows="3"
          value={newPost.content}
          onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
        ></textarea>
        <button className="btn btn-primary" onClick={handleCreatePost}>
          Post
        </button>
      </div>

      <div className="list-group">
        {posts.length > 0 ? (
          posts.map((post) => {
              const user = post.users_permissions_user; 
            return (
              <div key={post.id} className="list-group-item">
                <h5>{post.title}</h5>
                <p>{post.content}</p>
                <small className="text-muted">
                  Published: {post.Published} | By:{" "}
                  {user ? user.username : "Unknown User"}
                 
                </small>


{/* Show delete button if logged-in user is the author */}
        {user && user.id === loggedInUser && (
          <button
            className="btn btn-danger btn-sm ms-3"
            onClick={() => handleDeletePost(post.documentId)}
          >
            Delete
          </button>
        )}


              </div>
            );
          })
        ) : (
          <p>No posts available</p>
        )}
      </div>
    </div>
  );
}

export default Posts;
