document.querySelector("button").addEventListener("click",(event) => {
    event.target.textContent = "You just clicked"; 
    getJsonPlaceholder();
    showJsonPlaceholder();
},false);


const getJsonPlaceholder = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const jsonUserData = await response.json();
    console.log("I run");
    return jsonUserData; 
}

const showJsonPlaceholder = async () => {
    const data = await getJsonPlaceholder();
    const myUsers = data;
    console.log(myUsers);
}