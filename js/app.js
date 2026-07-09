const container = document.querySelector('.container');
const face = document.querySelector('.face');
const informationCity = document.querySelector('.information-city');
const itemSearch = document.querySelector('.item-search');
const cityInput = document.querySelector('#city-input');
const errorMsg = document.querySelector('.error-msg');
const btnSearch = document.querySelector('.btn-search');
const parentTemp = document.querySelector('.information-Weather');
const parentForecast = document.querySelector('#forecast-container');

const createDiv = () => {
    const div = document.createElement('div');
    div.className = 'forecast-item';
    return div;
};
const createH2 = (status) => {
    const h2 = document.createElement('h2');
    h2.className = 'status-temp';
    h2.textContent = status;
    return h2;
};
const createSpan = (val) => {
    const span = document.createElement('span');
    span.textContent = val;
    return span;
};
const createImg = (source) => {
    const img = document.createElement('Img');
    img.setAttribute('src', source)
    return img;
};

const fetchData = async (searchItem, days) => {
    try {
        const res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=3860845caf30462eb93185049260607&q=${searchItem}&days=6`);
        if (!res.ok) {
            throw new Error('Make sure the city name is correct');
        } else {
            parentForecast.textContent = '';
        }
        const data = await res.json();
        informationCity.children[0].textContent = data.current.temp_c + '°';
        informationCity.children[1].children[0].textContent = data.location.name;
        informationCity.children[1].children[1].textContent = data.location.localtime;
        informationCity.children[2].src = 'https:' + data.current.condition.icon;
        parentTemp.children[1].textContent = data.current.condition.text;
        parentTemp.children[2].children[1].textContent = data.forecast.forecastday[0].day.maxtemp_c + '°';
        parentTemp.children[3].children[1].textContent = data.forecast.forecastday[0].day.mintemp_c + '°';
        parentTemp.children[4].children[1].textContent = data.current.humidity + '%';
        parentTemp.children[5].children[1].textContent = data.current.cloud + '%';
        parentTemp.children[6].children[1].textContent = data.current.wind_kph + 'km/h';

        const weatherDictionary = {
            1000: 'sunny',

            1003: 'cloudy',
            1006: 'cloudy',
            1009: 'cloudy',
            1030: 'cloudy',
            1135: 'cloudy',
            1147: 'cloudy',

            1063: 'rain',
            1150: 'rain',
            1153: 'rain',
            1180: 'rain',
            1183: 'rain',
            1186: 'rain',
            1189: 'rain',
            1192: 'rain',
            1195: 'rain',
            1240: 'rain',
            1243: 'rain',
            1246: 'rain',
            1273: 'rain',
            1276: 'rain',

            1066: 'snow',
            1069: 'snow',
            1072: 'snow',
            1114: 'snow',
            1117: 'snow',
            1168: 'snow',
            1171: 'snow',
            1198: 'snow',
            1201: 'snow',
            1204: 'snow',
            1207: 'snow',
            1210: 'snow',
            1213: 'snow',
            1216: 'snow',
            1219: 'snow',
            1222: 'snow',
            1225: 'snow',
            1237: 'snow',
            1249: 'snow',
            1252: 'snow',
            1255: 'snow',
            1258: 'snow',
            1261: 'snow',
            1264: 'snow',
            1279: 'snow',
            1282: 'snow',
        };
        const code = data.current.condition.code;

        data.forecast.forecastday.forEach((element, index) => {
            if (index === 0) {
                return;
            } else {
                const icon = 'https:' + data.forecast.forecastday[index].day.condition.icon;
                const myDate = new Date(data.forecast.forecastday[index].date);
                const dayName = Intl.DateTimeFormat('en-US', {
                    weekday: 'long',
                }).format(myDate);
                const day = dayName;
                const status = weatherDictionary[code];
                const temp = data.forecast.forecastday[index].day.avgtemp_c + '°';
                const myContainer = createDiv();
                myContainer.append(createImg(icon), createSpan(day), createH2(status), createSpan(temp));
                parentForecast.appendChild(myContainer);
            }
        });

        container.classList.remove('sunny', 'rain', 'snow', 'cloudy');
        container.classList.add(weatherDictionary[code]);
    } catch (err) {
        errorMsg.classList.add('err-msg');
        errorMsg.textContent = 'Make sure the city name is correct';
        itemSearch.before(errorMsg);

    }
}

const handleSearch = () => {
    errorMsg.remove();
    const txtInput = cityInput.value;
    if (txtInput.trim()) {
        cityInput.value = '';

        fetchData(txtInput);
    } else {
        errorMsg.classList.add('err-msg');
        errorMsg.textContent = 'The input field is empty';
        itemSearch.before(errorMsg);
    }
};
btnSearch.addEventListener('click', handleSearch);

cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

const getLocation = () => {
    if (navigator.geolocation) {
        const success = (pos) => {
            const lat = pos.coords.latitude;
            const los = pos.coords.longitude;
            fetchData(`${lat}, ${los}`);
        };
        const error = (err) => {
            fetchData('cairo');
        };
        navigator.geolocation.getCurrentPosition(success, error);
    } else {
        console.log('Your browser does not support location services');
    }
};
addEventListener('DOMContentLoaded', getLocation);

const displayFace = () => {
    face.classList.add('tran');
    setTimeout(() => {
        face.classList.add('afterTran');
    }, 2000);
};
setTimeout(displayFace, 5000);
