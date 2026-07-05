const data = () => {
    const url = "https://jsonplaceholder.typicode.com/todos"
    fetch(url)
    .then((response) => response.json())
    .then((json) => showData(json));
}

const showData = (todo) => {
    const postContainer = document.getElementById("post-container");
    todo.forEach(todo => {
        const postCard = document.createElement("div");
        postCard.innerHTML = `
        <div class="post-card">
            <h1>${todo.title}</h1>
            <p>userId: ${todo.userId}</p>
            <p>id: ${todo.id}</p>
            <p>completed: ${todo.completed == true ? 
                '<i class="fa-regular fa-square-check"></i>'

                : '<i class="fa-solid fa-square-check"></i>'
            }</p>
        </div>
        `;
        postContainer.appendChild(postCard);
    })
}
data()