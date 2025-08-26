const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const containerPosts = document.getElementById("posts-container")

function render(posts){
    let listPosts = ""
    for(let i =0; i < posts.length; i++){
        listPosts +=`
            <div class="content">
                <div class="header-post">
                    <img class="user-img" src="${posts[i].avatar}" alt="user photo profile">
                    <div class="info-container">
                        <h1>${posts[i].name}</h1>
                        <h2>${posts[i].location}</h2>
                    </div>
                </div>
                <img class="post-img" src="${posts[i].post}" alt="user photo post">
                <div class="bottom-post">
                    <div class="interactions-post">
                        <img id="heart-icon" class="icon" src="images/icon-heart.png" alt="icon heart">
                        <img class="icon" src="images/icon-comment.png" alt="icon comment">
                        <img class="icon" src="images/icon-dm.png" alt="icon share">
                    </div>
                    <p><span id="nr-likes">${posts[i].likes}</span> likes</p>
                    <div class="description-post">
                        <h1>${posts[i].username}</h1>
                        <h3>${posts[i].comment}</h3>
                    </div>
                </div>
            </div>
        `
    }
    containerPosts.innerHTML = listPosts
}

render(posts)

const heartIcon = document.getElementById("heart-icon")
const likes = document.getElementById("nr-likes")

heartIcon.addEventListener("click", function(){
    likes.innerHTML = Number(likes.innerHTML) + 1
})