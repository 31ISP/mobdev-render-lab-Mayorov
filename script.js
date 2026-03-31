async function fetchData()
{
    const data = await fetch("https://kitek.ktkv.dev/static/spotify.json")
    const json = await data.json()
    console.log(json);
    
    const container = document.querySelector('#container')
    container.innerHTML = `
    <div class="card">
        <h2>${data.name}</h2>
        <p>Возраст: ${data.age}</p>
    </div>
    `
    
    items.forEach((item) => {
    const div = document.createElement('div')
    div.className = 'item'
    div.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    `
    container.appendChild(div)
})
}

fetchData()
