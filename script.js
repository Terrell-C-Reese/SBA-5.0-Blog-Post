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

function renderPosts() {
  postsContainer.innerHTML = "";

  if (posts.length === 0) {
    postsContainer.innerHTML = `<p class="empty-state">No blog posts yet. Write your first entry above!</p>`;
    return;
  }

  posts.forEach((post) => {
    const postCard = document.createElement("article");
    postCard.classList.add("post-card");

    const postHeader = document.createElement("div");
    postHeader.classList.add("post-header");

    const postTitle = document.createElement("h3");
    postTitle.classList.add("post-title");
    postTitle.textContent = post.title;

    const postTimestamp = document.createElement("span");
    postTimestamp.classList.add("post-timestamp");
    postTimestamp.textContent = post.timestamp;

    postHeader.appendChild(postTitle);
    postHeader.appendChild(postTimestamp);

    const postContent = document.createElement("p");
    postContent.classList.add("post-content");
    postContent.textContent = post.content;

    const postActions = document.createElement("div");
    postActions.classList.add("post-actions");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("btn", "btn-edit");
    editBtn.dataset.id = post.id;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("btn", "btn-delete");
    deleteBtn.dataset.id = post.id;

    postActions.appendChild(editBtn);
    postActions.appendChild(deleteBtn);

    postCard.appendChild(postHeader);
    postCard.appendChild(postContent);
    postCard.appendChild(postActions);

    postsContainer.appendChild(postCard);
  });
}

function resetFormState() {
  postForm.reset();
  editingPostId = null;
  formHeading.textContent = "Create a New Post";
  submitBtn.textContent = "Publish Post";
  cancelEditBtn.classList.add("hidden");
  titleError.textContent = "";
  contentError.textContent = "";
}

function handleFormSubmit(event) {
  event.preventDefault();

  const titleValue = titleInput.value;
  const contentValue = contentInput.value;

  if (!validateForm(titleValue, contentValue)) {
    return;
  }

  if (editingPostId) {
    const postIndex = posts.findIndex((post) => post.id === editingPostId);
    if (postIndex !== -1) {
      posts[postIndex].title = titleValue.trim();
      posts[postIndex].content = contentValue.trim();
      posts[postIndex].timestamp = `${formatDate(Date.now())} (Edited)`;
    }
  } else {
    const newPost = {
      id: generateId(),
      title: titleValue.trim(),
      content: contentValue.trim(),
      timestamp: formatDate(Date.now()),
    };
    posts.unshift(newPost); 
  }

  savePostsToStorage();
  renderPosts();
  resetFormState();
}

function handlePostActions(event) {
  const target = event.target;
  const postId = target.dataset.id;

  if (!postId) return;

  if (target.classList.contains("btn-delete")) {
    posts = posts.filter((post) => post.id !== postId);
    if (editingPostId === postId) {
      resetFormState();
    }
    savePostsToStorage();
    renderPosts();
  }

  if (target.classList.contains("btn-edit")) {
    const postToEdit = posts.find((post) => post.id === postId);
    if (postToEdit) {
      editingPostId = postToEdit.id;
      titleInput.value = postToEdit.title;
      contentInput.value = postToEdit.content;

      formHeading.textContent = "Edit Post";
      submitBtn.textContent = "Update Post";
      cancelEditBtn.classList.remove("hidden");

      titleError.textContent = "";
      contentError.textContent = "";
      titleInput.focus();
    }
  }
}
postForm.addEventListener("submit", handleFormSubmit);
postsContainer.addEventListener("click", handlePostActions);
cancelEditBtn.addEventListener("click", resetFormState);
loadPostsFromStorage();
renderPosts();