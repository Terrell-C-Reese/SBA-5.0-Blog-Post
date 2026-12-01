let posts = [];
let editingPostId = null;

const postForm = document.getElementById("post-form");
const formHeading = document.getElementById("form-heading");
const titleInput = document.getElementById("post-title");
const contentInput = document.getElementById("post-content");
const titleError = document.getElementById("title-error");
const contentError = document.getElementById("content-error");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const postsContainer = document.getElementById("posts-container");

const STORAGE_KEY = "personalBlogPosts";

function generateId() {
  return Date.now().toString();
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function savePostsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function loadPostsFromStorage() {
  const storedPosts = localStorage.getItem(STORAGE_KEY);
  if (storedPosts) {
    posts = JSON.parse(storedPosts);
  }
}

function validateForm(title, content) {
  let isValid = true;
  titleError.textContent = "";
  contentError.textContent = "";

  if (title.trim() === "") {
    titleError.textContent = "Please enter a title for your blog post.";
    isValid = false;
  }

  if (content.trim() === "") {
    contentError.textContent = "Post content cannot be empty.";
    isValid = false;
  }

  return isValid;
}



