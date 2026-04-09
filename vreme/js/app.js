const weatherForm = document.getElementById('weather-form');
const cityList = document.getElementById('city-list');
const searchBar = document.getElementById('search-bar');

let savedCities = JSON.parse(localStorage.getItem('weatherCities')) || [];

function displayCities(filter = '') {
    cityList.innerHTML = '';
    const filtered = savedCities.filter(c => c.name.toLowerCase().includes(filter.toLowerCase()));

    filtered.forEach((city, index) => {
        const div = document.createElement('div');
        div.className = `city-item ${city.isFavorite ? 'highlight' : ''}`;
        div.innerHTML = `
            <div>
                <strong title="Zapisano: ${city.date}">${city.name}</strong> - ${city.desc}
                <div style="font-size: 1.5rem;">${city.temp}°C</div>
            </div>
            <div>
                <button onclick="toggleFavorite(${index})">⭐</button>
                <button onclick="deleteCity(${index})">🗑️</button>
            </div>
        `;
        cityList.appendChild(div);
    });
}

if(weatherForm) {
    weatherForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newCity = {
            name: document.getElementById('city-name').value,
            temp: document.getElementById('city-temp').value,
            desc: document.getElementById('weather-desc').value,
            date: new Date().toLocaleString(),
            isFavorite: false
        };
        savedCities.push(newCity);
        localStorage.setItem('weatherCities', JSON.stringify(savedCities));
        weatherForm.reset();
        displayCities();
    });
}

function deleteCity(index) {
    savedCities.splice(index, 1);
    localStorage.setItem('weatherCities', JSON.stringify(savedCities));
    displayCities();
}

function toggleFavorite(index) {
    savedCities[index].isFavorite = !savedCities[index].isFavorite;
    localStorage.setItem('weatherCities', JSON.stringify(savedCities));
    displayCities();
}

if(searchBar) {
    searchBar.addEventListener('input', (e) => displayCities(e.target.value));
}

displayCities();