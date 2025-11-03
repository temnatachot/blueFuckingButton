document.querySelector("button").addEventListener("click",(event) => {
    event.target.textContent = "You just clicked";
    const view1 = document.getElementById('view1');
    view1.style.display = "none";
    getJsonPlaceholder();
    showJsonPlaceholder();
},false);


const getJsonPlaceholder = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const user = await fetch("https://jsonplaceholder.typicode.com/users");
    const jsonUserData = await user.json();
    const jsonPostData = await response.json();
    const jsonData = [jsonUserData,jsonPostData]
    return jsonData; 
}

const showJsonPlaceholder = async () => {
    const data = await getJsonPlaceholder();
    displayPost(data);
    
}

const displayPost = (jsonData) => {
    const container = document.getElementById('view2');
    const fragment = document.createDocumentFragment();
    
             jsonData[1].forEach(post => {
                const userName = getUserName(post.userId,jsonData[0]);
                const postElement = document.createElement('div');            
                postElement.classList.add('box');
                const h2 = document.createElement('h2');
                h2.textContent = post.title;
                const p = document.createElement('p');
                p.textContent = post.body
                const userId = document.createElement('small');
                userId.textContent = `User ID: ${post.userId} Username: ${userName}`;
                postElement.appendChild(h2);
                postElement.appendChild(p);
                postElement.appendChild(userId);


                fragment.appendChild(postElement);
            });
            container.appendChild(fragment); 
}

const getUserName = (userId,AllUser) => {
    for(let i =0;i< Object.keys(AllUser).length;i++) {
        if ( AllUser[i].id === userId) {
            return AllUser[i].name;
        }
    }
}
