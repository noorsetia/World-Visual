const body = document.querySelector("body");

// HEADER FOR TITLE THE WEBSITE.
const head = document.createElement("header");
head.innerHTML = `<h1>World Countries Data</h1>`;
body.appendChild(head);

let p1 = document.createElement("p");
p1.innerText = `Currently, we have ${countriesData.length} countries`;
head.appendChild(p1);

let main = document.createElement("main");
body.appendChild(main);

// SEARCH INPUT FOR SEARCHING THE COUNTRY.
let search = document.createElement("input");
search.setAttribute("type", "text");
search.setAttribute("placeholder", "Search countries by name, capital, and languages...");
main.appendChild(search);

// MAKING SEARCH BAR WORKABLE.
search.addEventListener("input", () => {
    const searchValue = search.value.toLowerCase();
    const filteredCountries = countriesData.filter(country => {
        const countryName = (country.name || "").toLowerCase();
        const capitalName = (country.capital || "").toLowerCase();
        const languages = (country.languages ? country.languages.join(" ") : "").toLowerCase();
        
        return countryName.includes(searchValue) || 
               capitalName.includes(searchValue) || 
               languages.includes(searchValue);
    });
    country(filteredCountries);
});

// BUTTONS FOR SHOWING COUNTRY, CAPITAL, POPULATIONS WHEN CLICKED.
let div1 = document.createElement("div");
div1.classList.add("buttonbar");
main.appendChild(div1);

let button1 = document.createElement("button");
button1.classList.add("btn");
button1.textContent = "NAME";
div1.appendChild(button1);

let button2 = document.createElement("button");
button2.classList.add("btn");
button2.textContent = "CAPITAL";
div1.appendChild(button2);

let button3 = document.createElement("button");
button3.classList.add("btn");
button3.textContent = "POPULATION";
div1.appendChild(button3);

// MAKE BUTTONS WORKABLE
let nameAsc = true;
let capitalAsc = true;
let populationAsc = true;

button1.addEventListener("click", () => {
    const sortByName = [...countriesData].sort((a, b) => {
        return nameAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    });
    nameAsc = !nameAsc;
    button1.textContent = `NAME ${nameAsc ? "↑" : "↓"}`;
    button2.textContent = "CAPITAL";
    button3.textContent = "POPULATION";
    country(sortByName);
});

button2.addEventListener("click", () => {
    const sortByCapital = [...countriesData].sort((a, b) => {
        const capitalA = (a.capital || "Unknown").toLowerCase();
        const capitalB = (b.capital || "Unknown").toLowerCase();
        return capitalAsc ? capitalA.localeCompare(capitalB) : capitalB.localeCompare(capitalA);
    });
    capitalAsc = !capitalAsc;
    button2.textContent = `CAPITAL ${capitalAsc ? "↑" : "↓"}`;
    button1.textContent = "NAME";
    button3.textContent = "POPULATION";
    country(sortByCapital);
});

button3.addEventListener("click", () => {
    const sortByPopulation = [...countriesData].sort((a, b) => {
        return populationAsc ? a.population - b.population : b.population - a.population;
    });
    populationAsc = !populationAsc;
    button3.textContent = `POPULATION ${populationAsc ? "↑" : "↓"}`;
    button1.textContent = "NAME";
    button2.textContent = "CAPITAL";
    country(sortByPopulation);
});

// FOR SHOWING ALL THE COUNTRIES WITH THEIR PROPERTIES.
let container = document.createElement("div");
container.className = "data";
body.appendChild(container);

function country(countries) {
    container.innerHTML = "";
    countries.forEach(item => {
        const div2 = document.createElement("div");
        div2.classList.add("box");
        
        // Fixed syntax errors from the previous code (e.g. missing quotes, closing tags)
        div2.innerHTML = `
            <img src="${item.flag}" class="flag-img" alt="${item.name} flag">
            <h2>${item.name}</h2>
            <p><strong>Capital:</strong> ${item.capital || 'N/A'}</p>
            <p><strong>Population:</strong> ${item.population.toLocaleString()}</p>
            <p><strong>Language:</strong> ${item.languages ? item.languages.join(', ') : 'N/A'}</p>
        `;
        container.appendChild(div2);
    });
}
country(countriesData);

// CHART FUNCTIONS
function drawPopulationChart() {
    const topCountries = [...countriesData]
        .sort((a, b) => b.population - a.population)
        .slice(0, 10);
    const labels = topCountries.map(c => c.name);
    const data = topCountries.map(c => c.population);

    return {
        type: 'bar',
        data: {
            labels: labels,
            datasets:[{
                label: 'Population',
                data: data,
                backgroundColor: 'orange',
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false, /* Allows wrapper to handle height */
            scales: { x: { beginAtZero: true } }
        }
    };
}

function drawLanguageChart() {
    let languageCount = {};
    countriesData.forEach(country => {
        if(country.languages) {
            country.languages.forEach(lang => {
                languageCount[lang] = (languageCount[lang] || 0) + 1;
            });
        }
    });

    const sorted = Object.entries(languageCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
    const labels = sorted.map(l => l[0]);
    const data = sorted.map(l => l[1]);

    return {
        type: 'bar',
        data: {
            labels: labels,
            datasets:[{
                label: 'Number of Countries',
                data: data,
                backgroundColor: 'orange'
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: { x: { beginAtZero: true } }
        }
    };
}

window.onload = () => {
    let toggleDiv = document.createElement("div");
    
    // Added a .chart-container wrapper for responsiveness
    toggleDiv.innerHTML = `
        <div id="toggleButtons">
            <button id="populationBtn" style="background-color: orange;">POPULATION</button>
            <button id="languageBtn">LANGUAGES</button>
        </div>
        <h3 id="chartTitle">10 Most populated countries in the world</h3>
        <div class="chart-container" style="height: 400px;">
            <canvas id="mainChart"></canvas>
        </div>
    `;
    body.appendChild(toggleDiv);

    updateChart(drawPopulationChart(), "10 Most populated countries in the world");

    document.getElementById('populationBtn').addEventListener("click", () => {
        updateChart(drawPopulationChart(), "10 Most populated countries in the world");
        document.getElementById("populationBtn").style.backgroundColor = "orange";
        document.getElementById("languageBtn").style.backgroundColor = "#e0e0e0";
    });

    document.getElementById('languageBtn').addEventListener("click", () => {
        updateChart(drawLanguageChart(), "10 Most spoken languages in the world");
        document.getElementById("languageBtn").style.backgroundColor = "orange";
        document.getElementById("populationBtn").style.backgroundColor = "#e0e0e0";
    });
};

let currentChart;
function updateChart(config, titleText) {
    if (currentChart) {
        currentChart.destroy();
    }
    const ctx = document.getElementById("mainChart").getContext('2d');
    currentChart = new Chart(ctx, config);
    document.getElementById('chartTitle').textContent = titleText;
}