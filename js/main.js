document.querySelector("button").addEventListener("click",(event) => {
    event.target.textContent = "You just clicked";
    const view1 = document.getElementById('view1');
    view1.style.display = "none";
    getJsonPlaceholder();
    showJsonPlaceholder();
},false);


const getJsonPlaceholder = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const jsonUserData = await response.json();
    return jsonUserData; 
}

const showJsonPlaceholder = async () => {
    const posts = await getJsonPlaceholder();
    displayPost(posts);
}

const displayPost = (posts) => {
    const container = document.getElementById('view2');
            posts.forEach(post => {
                const postElement = document.createElement('div');            
                postElement.innerHTML = `
                    <h2>${post.title}</h2>
                    <p>${post.body}</p>
                    <small>User ID: ${post.userId}</small>
                `;
                postElement.classList.add('box');
                container.appendChild(postElement);
            });
}
