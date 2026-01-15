const buttons=document.querySelectorAll('.menu-btn')
const pages=document.querySelectorAll('.page')

buttons.forEach(btn=>{
btn.addEventListener('click',()=>{
buttons.forEach(b=>b.classList.remove('active'))
btn.classList.add('active')
pages.forEach(page=>page.classList.remove('active'))
document.getElementById(btn.dataset.page).classList.add('active')
})
})

class Movie{
constructor(title,mood,img,description){
this.title=title
this.mood=mood
this.img=img||"https://via.placeholder.com/180x270?text=No+Image"
this.description=description||"No description available."
}
}

const defaultMovies=[
new Movie("Avatar","happy","https://m.media-amazon.com/images/M/MV5BZDYxY2I1OGMtN2Y4MS00ZmU1LTgyNDAtODA0MzAyYjI0N2Y2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"),
new Movie("Stranger Things","angry","https://i.guim.co.uk/img/media/344f3917f3e40dbb745e498dd31ab84e4b098981/0_901_3000_2400/master/3000.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=cdadb2f0061a9d1671d268efdd5a572d"),
new Movie("Jaws","sad","https://cdn.europosters.eu/image/1300/116103.jpg"),
new Movie("The Batman","happy","https://m.media-amazon.com/images/M/MV5BMmU5NGJlMzAtMGNmOC00YjJjLTgyMzUtNjAyYmE4Njg5YWMyXkEyXkFqcGc@._V1_.jpg"),
new Movie("Inception","happy","https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg"),
new Movie("The Dark Knight","angry","https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg"),
new Movie("Titanic","sad","https://m.media-amazon.com/images/I/811lT7khIrL._AC_UF1000,1000_QL80_.jpg"),
new Movie("Interstellar","happy","https://m.media-amazon.com/images/I/91g-WjXKe7L._AC_UF894,1000_QL80_.jpg"),
new Movie("The Matrix","angry","https://resizing.flixster.com/vQPZM_fQCjrk1MByVMdJsKZEXIA=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p22804_v_h6_am.jpg"),
new Movie("Forrest Gump","happy","https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg")
]

class MovieApp{
constructor(){
this.userMovies=JSON.parse(localStorage.getItem("movies"))||[]
this.favoriteMovies=JSON.parse(localStorage.getItem("favorites"))||[]
this.moviesContainer=document.querySelector('#home .movies')
this.moodCards=document.querySelectorAll('.mood-card')
this.searchInput=document.querySelector('.search')
this.favoritesContainer=document.querySelector('#favorites')
this.renderMovies()
this.moodCards.forEach(card=>{
card.addEventListener('click',()=>{
this.moodCards.forEach(c=>c.style.outline='none')
card.style.outline='4px solid white'
this.renderMovies(card.classList[1])
})
})
this.usernameInput=document.getElementById("username")
this.saveNameBtn=document.getElementById("saveNameBtn")
this.greeting=document.getElementById("greeting")
const savedName=localStorage.getItem("username")||"Guest"
this.usernameInput.value=savedName
this.updateGreeting(savedName)
this.saveNameBtn.addEventListener('click',()=>{
const name=this.usernameInput.value.trim()||"Guest"
localStorage.setItem("username",name)
this.updateGreeting(name)
})
this.searchInput.addEventListener('input',()=>{
const query=this.searchInput.value.toLowerCase()
this.renderSearch(query)
})
this.createPopup()
}

updateGreeting(name){this.greeting.textContent=`Hello, ${name}!`}

saveToLocal(){
localStorage.setItem("movies",JSON.stringify(this.userMovies))
localStorage.setItem("favorites",JSON.stringify(this.favoriteMovies))
}

renderMovies(filterMood){
this.moviesContainer.innerHTML=""
const allMovies=[...defaultMovies,...this.userMovies]
const list=filterMood?allMovies.filter(m=>m.mood===filterMood):allMovies
list.forEach(movie=>{
const div=document.createElement("div")
div.className="movie"
div.innerHTML=`<img src="${movie.img}"><p>${movie.title}</p>`
div.addEventListener('click',()=>this.showPopup(movie))
this.moviesContainer.appendChild(div)
})
this.renderFavorites()
}

renderFavorites(){
let resultsDiv=this.favoritesContainer.querySelector('.movies')
if(!resultsDiv){
resultsDiv=document.createElement('div')
resultsDiv.className='movies'
this.favoritesContainer.appendChild(resultsDiv)
}
resultsDiv.innerHTML=""
this.favoriteMovies.forEach((movie,index)=>{
const div=document.createElement("div")
div.className="movie"
div.innerHTML=`<img src="${movie.img}"><p>${movie.title}</p><button class="delete-btn">🗑</button>`
div.querySelector(".delete-btn").addEventListener('click',()=>{
this.favoriteMovies.splice(index,1)
this.saveToLocal()
this.renderFavorites()
})
resultsDiv.appendChild(div)
})
}

renderSearch(query){
const searchContainer=document.querySelector('#search')
let resultsDiv=searchContainer.querySelector('.movies')
if(!resultsDiv){
resultsDiv=document.createElement('div')
resultsDiv.className='movies'
searchContainer.appendChild(resultsDiv)
}
resultsDiv.innerHTML=""
const allMovies=[...defaultMovies,...this.userMovies]
const filtered=allMovies.filter(m=>m.title.toLowerCase().includes(query))
filtered.forEach(movie=>{
const div=document.createElement("div")
div.className="movie"
div.innerHTML=`<img src="${movie.img}"><p>${movie.title}</p>`
div.addEventListener('click',()=>this.showPopup(movie))
resultsDiv.appendChild(div)
})
}

createPopup(){
this.popup=document.createElement('div')
this.popup.className='popup'
this.popup.style.display='none'
this.popup.style.position='fixed'
this.popup.style.top='50%'
this.popup.style.left='50%'
this.popup.style.transform='translate(-50%, -50%)'
this.popup.style.background='#111'
this.popup.style.color='white'
this.popup.style.padding='20px'
this.popup.style.borderRadius='16px'
this.popup.style.zIndex=1000
this.popup.style.width='300px'
this.popup.style.textAlign='center'
this.popup.innerHTML=`<img id="popup-img" src="" style="width:200px; border-radius:12px;">
<h3 id="popup-title"></h3>
<p id="popup-desc">No description</p>
<button id="add-favorite-btn">Add to Favorites ❤️</button>
<button id="close-popup-btn" style="margin-top:10px;">Close</button>`
document.body.appendChild(this.popup)
document.getElementById('close-popup-btn').addEventListener('click',()=>{this.popup.style.display='none'})
this.addFavBtn=document.getElementById('add-favorite-btn')
}

showPopup(movie){
this.popup.style.display='block'
document.getElementById('popup-img').src=movie.img
document.getElementById('popup-title').textContent=movie.title
document.getElementById('popup-desc').textContent=movie.description
this.addFavBtn.onclick=()=>{
if(!this.favoriteMovies.some(f=>f.title===movie.title)){
this.favoriteMovies.push(movie)
this.saveToLocal()
this.renderFavorites()
alert(`${movie.title} added to Favorites!`)
}else{
alert(`${movie.title} is already in Favorites!`)
}
}
}
}

const app=new MovieApp()
