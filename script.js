const body = document.querySelector("body"); 

// Use CSS for styling the website.

const style = document.createElement("style");
style.textContent = `
    * {
        margin: 0;
        /* padding: 0; */
    }

    body {
        text-align: center;
    }

    header{
        background-color:rgba(207, 207, 201, 0.42);
        text-align: center;
        color:rgb(238, 167, 15);
        padding: 1em;
    }
    h1 {
        letter-spacing: 0.1rem;
    }
    header p {
        font-size: 18px; 
        margin-top: 1em; 
        color: black;
    }   

    input {
        border-radius: 1.5em;
        color: black;
        width: 50%;
        padding: 0.7em;
        margin-top: 2em;
    }   

    .buttonbar {
        margin-top: 2.8em;
    }
    .btn {
        margin-left: 1.8em;
        background-color:rgb(243, 171, 88);
        border-radius: 1.2em;
        box-sizing: 1em;
        width: 15em;
        padding: 0.5em;
    }
    input, .btn {
        box-sizing: border-box;
    }

    #mainChart {
        margin-bottom: 1.5em;
        font-size: 8em;
    }
    
`;
document.head.appendChild(style);

// HEADER FOR TITLE THE WEBSITE.

const head = document.createElement("header");
head.innerHTML = `<h1>World Countries Data</h1>`;
body.appendChild(head);

let p1 = document.createElement("p");
p1.innerText = "Currently, we have 250 countries";
head.appendChild(p1);

let main = document.createElement("main");
body.appendChild(main);

// SEARCH INPUT  FOR SEARCHING THE COUNTRY.

let search = document.createElement("input");
search.setAttribute("type", "text");
search.setAttribute("placeholder", "Search countries by name, city and languages");
main.appendChild(search);

// MAKING SEARCH BAR WORKABLE.

search.addEventListener("input", () => {
    const searchValue = search.value.toLowerCase();

    const filteredCountries = countriesData.filter(country => {
        const countryName = (country.name || "").toLowerCase();
        const capitalName = (country.capital || "").toLowerCase();
        return countryName.includes(searchValue) || capitalName.includes(searchValue);
    });

    // console.log("Search Value:", searchValue);
    // console.log("Filtered Result:", filteredCountries);
    country(filteredCountries);
});


// BUTTONS FOR SHOWING COUNTRY, CAPITAL, POPULATIONS WHEN CLICKED.

let div1 = document.createElement("div");
div1.classList = "buttonbar";
main.appendChild(div1);


let button1 = document.createElement("button");
button1.classList = "btn";
button1.textContent = "NAME";
div1.appendChild(button1);

let button2 = document.createElement("button");
button2.classList = "btn";
button2.textContent = "CAPITAL";
div1.appendChild(button2);

let button3 = document.createElement("button");
button3.classList = "btn";
button3.textContent = "POPULATION";
div1.appendChild(button3);

// MAKE BUTTON WORKABLE 
let nameAsc = true;
let capitalAsc = true;
let populationAsc = true;

button1.addEventListener("click", () => {
    const sortByName = [...countriesData].sort((a, b) => {
        return nameAsc
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name)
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
        const capitalB =  (b.capital || "Unknown").toLowerCase();
        return capitalAsc
            ? capitalA.localeCompare(capitalB)
            : capitalB.localeCompare(capitalA)
    });
    capitalAsc = !capitalAsc;

    button2.textContent = `CAPITAL ${capitalAsc ?  "↑" : "↓"}`;
    button1.textContent = "NAME";
    button3.textContent = "POPULATION";

    country(sortByCapital);
});

button3.addEventListener("click", () => {
    const sortByPopulation = [...countriesData].sort((a, b) => {
        return populationAsc
            ? a.population - b.population
            : b.population - a.population;
    });
    populationAsc = !populationAsc;

    button3.textContent = `POPULATION ${populationAsc ? "↑" : "↓"}`;
    button1.textContent = "NAME";
    button2.textContent = "COUNTRY";
    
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
        div2.classList = "box";
        

        div2.innerHTML = `
            <img src="${item.flag}" width = 250" class="flag-img">
            <h1>${item.name}</h1>

            <p><strong>Capital:</strong> ${item.capital}</h3>
            
            <p><strong>Population:</strong> ${item.population}</p>

            <p><strong>Language:</strong> ${item.languages}</p>
            
        ` ;
        container.appendChild(div2);
    });
} 
country(countriesData)


function drawPopulationChart() {
    const topCountries = [...countriesData]
        .sort((a,b) => b.population - a.population)
        .slice(0, 10);

    const labels = topCountries.map(c => c.name);
    const data = topCountries.map(c => c.population);
    
    return {
        type:'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Population',
                data: data,
                backgroundColor: 'orange',
            }]
        },
        options: {
            indexAxis: 'y',
            plugins: {
                title: {
                    display: true,
                    text: ''
                }
            },
            responsive: true,
            scales: {
                x: {
                    beginAtZero: true
                }
            }
        }
    };
}

function drawLanguageChart() {
    let languageCount = {};

    countriesData.forEach(country => {
        country.languages.forEach(lang => {
            languageCount[lang] = (languageCount[lang] || 0) + 1;
        });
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
            datasets: [{
                label: 'Number of Countries',
                data: data,
                backgroundColor: 'orange'
            }]
        },
        options: {
            indexAxis: 'y',
            plugins: {
                title: {
                    display: true,
                    text: ''
                }
            },
            responsive: true,
            scales: {
                x: {
                    beginAtZero: true
                }
            }
        }
    };
}



window.onload = () => {
let toggleDiv = document.createElement("div");
toggleDiv.innerHTML = `
    <div id="toggleButtons" style="text-align: center; margin-top: 2em;">
        <button id="populationBtn" style="padding: 0.5em 1em; margin: 0.5em; background-color: orange; border-radius: 5px;">POPULATION</button>
        <button id="languageBtn" style="padding: 0.5em 1em; margin: 0.5em; border-radius: 5px;">LANGUAGES</button>
        </div>
        <h3 id="chartTitle" style="text-align: center;">Most Populated countries in the World</h3>
        <canvas id="mainChart" width="500" height="200"></canvas>
`;
body.appendChild(toggleDiv);

updateChart(drawPopulationChart(), "10 Most populated countries in the world");

document.getElementById('populationBtn').addEventListener("click", () => {
    updateChart(drawPopulationChart(), "10 Most populated countries in the world");
    document.getElementById("populationBtn").style.backgroundColor = "orange";
    document.getElementById("languageBtn").style.backgroundColor = "";
});

document.getElementById('languageBtn').addEventListener("click", () => {
    updateChart(drawLanguageChart(), "10 Most spoken languages in the world");
    document.getElementById("languageBtn").style.backgroundColor = "orange";
    document.getElementById("populationBtn").style.backgroundColor = "";
});

};

let currentChart;

function updateChart(config, titleText) {
    if(currentChart) {
        currentChart.destroy();
    }
    const ctx = document.getElementById("mainChart").getContext('2d');
    currentChart = new Chart(ctx, config);
    document.getElementById('chartTitle').textContent = titleText;
};

