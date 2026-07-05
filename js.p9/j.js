const localData = () => {
  const url = "https://jsonplaceholder.typicode.com/posts"
   fetch(url)
  .then((response) => response.json())
  .then((json) => showData(json));
}

const showData = (post) => {
  const postContainer = document.getElementById("post-container");
  post.forEach(post => {
    const postCard = document.createElement("div");
    postCard.innerHTML = `
      
      <div class="post-card">
        <h1>${post.title}</h1>
        <p>${post.body}</p>
        <p>userId: ${post.userId}</p>
        <p>id: ${post.id}</p>

      </div>
    `;
    postContainer.appendChild(postCard);
  });
} 

localData()