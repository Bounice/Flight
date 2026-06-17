const today = new Date().toISOString().split('T')[0];
const departInput = document.getElementById('depart');
const returnInput = document.getElementById('return');
const fromInput = document.getElementById('from');
const toInput = document.getElementById('to');
const flightForm = document.getElementById('flightform');
const resultDiv = document.getElementById('resultcontainer');
const formMessage = document.getElementById('formMessage');

const validAirports = [
    'lagos los',
    'abuja abv',
    'kaduna kad',
    'port harcourt phc',
    'enugu ena',
    'uyo uyo',
    'kano kan',
    'ibadan iba',
    'ilorin ilr',
    'minna mna',
    'sokoto sko',
    'yola yla',
    'makurdi mkd',
    'benin bni',
    'akure akr',
    'calabar cbq',
    'jos jos',
    'london lhr',
    'london stansted',
    'london luton',
    'london gatwick',
    'london city lcv',
    'manchester man',
    'edinburgh edi',
    'glasgow gla',
    'birmingham bhx',
    'leeds lba',
    'bristol brs',
    'belfast bfs',
    'nottingham east midlands',
    'liverpool liv',
    'dubai dxb',
    'new york jfk',
    'accra acc',
    'johannesburg jnb',
    'nairobi nbo',
    'istanbul ist',
    'paris cdg',
    'berlin ber',
    'amsterdam ams',
    'rome fco',
    'madrid mad',
    'barcelona bcn',
    'singapore sin',
    'tokyo hnd',
    'bangkok bkk',
    'hong kong hkg',
    'seoul incheon',
    'doha doh',
    'abu dhabi adw',
    'riyadh ry',
    'los angeles lax',
    'toronto yyz',
    'mexico city mex',
    'cairo cai',
    'cape town cpt',
    'delhi del',
    'mumbai bom',
    'addis ababa add',
    'dar es salaam dar',
    'kigali kgl',
    'kampala ebb',
    'dakar dss',
    'casablanca cmn',
    'marrakech rak',
    'tunis tun',
    'durban dur',
    'mombasa mba',
    'lusaka lun',
    'harare hre',
    'gaborone gbe',
    'douala dla',
    'luanda lad',
    'abidjan abj',
    'kumasi kum',
    'alexandria aly',
    'sao paulo gig',
    'buenos aires eze',
    'rio de janeiro sdu',
    'lima lim',
    'bogota bog',
    'sydney syd',
    'melbourne mel',
    'auckland akl',
    'brisbane bne',
    'manila mnl',
    'jakarta cgk',
    'kuala lumpur kul',
    'taipei tpe',
    'jeddah jed',
    'kuwait kwi',
    'beirut bir',
    'amman amm',
    'frankfurt fra',
    'zurich zrh',
    'vienna vie',
    'stockholm arv',
    'dublin dub',
    'chicago ord',
    'san francisco sfo',
    'vancouver yvr',
    'miami mia',
    'boston bos',
    'seattle sea',
    'moscow svo',
    'prague prg',
    'budapest bud',
    'athens ath',
    'atlanta atl',
    'denver den',
    'dallas dfw',
    'houston iah',
    'philadelphia phl',
    'phoenix phx',
    'minneapolis msp',
    'detroit dtw',
    'orlando mco',
    'fort lauderdale fll',
    'las vegas lvs',
    'new orleans msy',
    'san diego san',
    'austin aus',
    'salt lake city slc'
];

departInput.min = today;
returnInput.min = today;
departInput.value = today;

function showError(message) {
    formMessage.textContent = message;
    formMessage.classList.remove('hidden');
    resultDiv.classList.add('hidden');
}

function clearError() {
    formMessage.textContent = '';
    formMessage.classList.add('hidden');
    resultDiv.classList.remove('hidden');
}

function isValidAirport(value) {
    return validAirports.includes(value.trim().toLowerCase());
}

flightForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fromValue = fromInput.value.trim();
    const toValue = toInput.value.trim();

    if (!isValidAirport(fromValue)) {
        showError('Please enter a valid departure location. Example: Lagos LOS or Abuja ABV.');
        return;
    }

    if (!isValidAirport(toValue)) {
        showError('Please enter a valid destination location. Example: Abuja ABV or Lagos LOS.');
        return;
    }

    if (fromValue.toLowerCase() === toValue.toLowerCase()) {
        showError('Departure and destination cannot be the same. Please choose two different airports.');
        return;
    }

    clearError();

    const data = {
        from: fromValue,
        to: toValue,
        depart: departInput.value,
        returnDate: returnInput.value,
        passengers: document.getElementById('passengers').value,
        travelClass: document.getElementById('class').value
    };

    resultDiv.innerHTML = '<div class="card loading">Searching flight... ✈️</div>';

    setTimeout(() => showMockResult(data, resultDiv), 1500);

    // For a real API call, replace the timeout with fetch:
    // try {
    //   const res = await fetch('/api/search-flights', {
    //     method: 'POST',
    //     headers: {'Content-Type': 'application/json'},
    //     body: JSON.stringify(data)
    //   });
    //   const flights = await res.json();
    //   console.log(flights);
    // } catch (error) {
    //   console.error(error);
    // }
});

function showMockResult(data, container) {
    const mockFlights = [
        { airline: 'Air Peace', time: '7:30 - 9:00', duration: '1h 30m', price: 45000 },
        { airline: 'Arik Air', time: '12:15 - 13:45', duration: '1h 30m', price: 52000 },
        { airline: 'Air Peace', time: '18:00 - 19:30', duration: '1h 30m', price: 48000 }
    ];

    let html = `<div class="card"><h2>Flights: ${data.from} to ${data.to} on ${data.depart}</h2>`;
    mockFlights.forEach((f, index) => {
        html += `
        <div class="flight-result">
          <div>
            <strong>${f.airline}</strong><br>
            <span style="color: #64748b;">${f.time} | ${f.duration}</span>
          </div>
          <div>
            <div class="price">$${f.price.toLocaleString()}</div>
            <button class="select-flight-btn" data-index="${index}" data-airline="${f.airline}" data-price="${f.price}" style="padding: 8px 16px; margin-top: 8px; background-color: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer;">Select</button>
          </div>
        </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;

    // Add event listeners to select buttons
    const selectButtons = container.querySelectorAll('.select-flight-btn');
    selectButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const airline = e.target.getAttribute('data-airline');
            const price = e.target.getAttribute('data-price');
            const confirmMessage = `✈️ Booking Confirmed!\n\nAirline: ${airline}\nPrice: $${parseInt(price).toLocaleString()}\nFrom: ${data.from}\nTo: ${data.to}\nDate: ${data.depart}\nPassengers: ${data.passengers}\nClass: ${data.travelClass}\n\nThank you for booking with us!`;
            alert(confirmMessage);
        });
    });
}