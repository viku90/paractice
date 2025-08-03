let btn=document.querySelector("button")
let usernameinp=document.querySelector(".usernameinp")
let card=document.querySelector(".card")


function getUserData(username){
    return fetch(`https://api.github.com/users/${username}`)
    .then(raw => raw.json())
}
function getUi(details){
    let data =` <img src="${details.avatar_url}" alt="Avatar"
          class="w-32 h-32 rounded-full border border-gray-600">
        <div class="flex-1">
          <h2 class="text-2xl font-bold">${details.name}</h2>
          <p class="text-gray-400 text-sm mb-2">@${details.login}</p>
          <p class="text-gray-300 mb-4">${details.bio}</p>
          <div class="flex flex-wrap gap-6 text-sm text-gray-400">
            <span><strong></strong>Followers :  ${details.followers}</span>
            <span><strong></strong> following : ${details.following}</span>
            <span><strong></strong> public repos : ${details.public_repos}</span>
          </div>
          <div class="mt-4">
            <a href="${details.url}" class="text-blue-400 hover:underline text-sm">View Profile</a>
          </div>
        </div>`
        card.innerHTML= data;
}

btn.addEventListener("click",function(){
    let username =usernameinp.value.trim();
    if(username.length>0){
        getUserData(username).then((data)=>{
            getUi(data)
        })
    }
    else{
        alert();
    }
})
