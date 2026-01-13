console.log('Ciao mondo!')

// fare una funzione che fa una chiamata fetch all'endpoint (https://striveschool-api.herokuapp.com/api/deezer/search?q=eluvetie)

//fare una funzione che cicla l'array di risultati e crea le card

// fare una funzione che crea l'html della card


//VARIABILI

const griglia = document.querySelector('#searchSection')
const input = document.querySelector ('#searchField')
const btn = document.querySelector ('#button-search')

btn.addEventListener('click', () => {
    const search = input.value
    getSongs (search)

} )
//FUNZIONI

function getSongs(searchValue = "eluvetie") {
    fetch('https://striveschool-api.herokuapp.com/api/deezer/search?q=' + searchValue)
        .then(response => response.json())
        .then(data => cardTrack(data.data))
        .catch(error => console.log(error));
}
//getSongs();


function cardTrack(songs) {
    griglia.innerHTML = ''
    for (let canzone of songs) {
       card = stampCard(canzone);
    griglia.appendChild(card)
}}


function stampCard(canzone) {
    const column = document.createElement ('div')
    column.classList.add('col')

    //     <div class="card" style="width: 18rem;">
    const card = document.createElement('div')
    card.classList.add('card')
    column.appendChild (card)

    //   <img src="..." class="card-img-top" alt="...">

    // const image = document.createElement('img')
    // image.classList.add('card-img-top')
    // image.alt = 'Album Cover'
    // image.src = canzone.album.cover_medium

    const image = document.createElement ('div')
    image.classList.add ('card-img-top')
    image.style.backgroundImage = 'url(' + canzone.album.cover_medium + ')'
    image.style.backgroundSize = 'cover'
    image.style.height = '300px'
    image.style.backgroundPosition = 'center'
    card.appendChild(image)

    //   <div class="card-body">
    const cardBody = document.createElement('div')
    cardBody.classList.add('card-body')
    card.appendChild(cardBody)

    //     <h5 class="card-title">Card title</h5>

    const title = document.createElement('h5')
    title.classList.add('card-title')
    title.innerText = canzone.title
    cardBody.appendChild(title)

    //     <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>

    const paragrafo = document.createElement('p')
    paragrafo.classList.add('card-text')
    paragrafo.innerText = canzone.artist.name
    card.appendChild(paragrafo)

    return card

}