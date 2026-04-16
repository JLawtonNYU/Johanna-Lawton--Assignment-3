
mapboxgl.accessToken = 'pk.eyJ1Ijoiam8tbGF3dG9uIiwiYSI6ImNtbmkydXpxMDA4c2oycW9nbnlqaWs1dXcifQ.DOFm94Z9HA6Z9JLTxK3reg';
const map = new mapboxgl.Map({
    container: 'map-container',
    style: 'mapbox://styles/mapbox/standard', // Use the standard style for the map
    config: {
        basemap: {
            showPointOfInterestLabels: false,
            show3dLandmarks: false
        }
    },
    projection: 'globe', // display the map as a globe
    zoom: 13.6, // initial zoom level, 0 is the world view, higher values zoom in
    center: [-73.94877, 40.74503] // center the map on this longitude and latitude

});

//create the popup
const popup1 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>New York Irish Center</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup2 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Culture Lab</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup3 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Riis Settlement</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup4 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>LIC Partnership</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup5 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>LIC Artists</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup6 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Trader Joe\s</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup7 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Queens Public Library at Hunter\s Point</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup8 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Queens Public Library at Long Island City</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup9 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Murray Playground</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup10 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Hunter\s Point South</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup11 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Gantry Plaza State Park</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup12 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Aviation High School</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup13 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Frank Sinatra High School</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);
const popup14 = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <h3>Queensbridge Park</h3>
    <p>Your description here.</p>
    <a class="popup-learn-more" href="https://your-website.com" target="_blank">Learn More</a>
`);

//The New York Irish Center
const marker1 = new mapboxgl.Marker({
    color: 'purple',
})
    .setLngLat([-73.95315, 40.74221])
    .setPopup(popup1)
    .addTo(map);
//CultureLab
const marker2 = new mapboxgl.Marker({
    color: 'purple',
})
    .setLngLat([-73.95475, 40.74757])
    .setPopup(popup2)
    .addTo(map);
//Riis Settlement
const marker3 = new mapboxgl.Marker({
    color: 'yellow',
})
    .setLngLat([-73.94295, 40.75471])
    .setPopup(popup3)
    .addTo(map);
//LIC Partnership
const marker4 = new mapboxgl.Marker({
    color: 'yellow',
})
    .setLngLat([-73.93897, 40.75056])
    .setPopup(popup4)
    .addTo(map);
//LIC Artists
const marker5 = new mapboxgl.Marker({
    color: 'purple',
})
    .setLngLat([-73.93639, 40.74245])
    .setPopup(popup5)
    .addTo(map);
//Trader Joe's
const marker6 = new mapboxgl.Marker({
    color: 'yellow',
})
    .setLngLat([-73.94449, 40.74645])
    .setPopup(popup6)
    .addTo(map);
//Queens Public Library at Hunter's Point
const marker7 = new mapboxgl.Marker({
    color: 'blue',
})
    .setLngLat([-73.95804, 40.74528])
    .setPopup(popup7)
    .addTo(map);
//Queens Public Library at LIC
const marker8 = new mapboxgl.Marker({
    color: 'blue',
})
    .setLngLat([ -73.93915, 40.75766])
    .setPopup(popup8)
    .addTo(map);
//Murray Playground
const marker9 = new mapboxgl.Marker({
    color: 'green',
})
    .setLngLat([-73.94876, 40.74721])
    .setPopup(popup9)
    .addTo(map);
//Hunter's Point South Park
const marker10 = new mapboxgl.Marker({
    color: 'green',
})
    .setLngLat([-73.96220, 40.73893])
    .setPopup(popup10)
    .addTo(map);
//Gantry Plaza
const marker11 = new mapboxgl.Marker({
    color: 'green',
})
    .setLngLat([-73.96066, 40.74202])
    .setPopup(popup11)
    .addTo(map);
//Aviation High School
const marker12 = new mapboxgl.Marker({
    color: 'orange',
})
    .setLngLat([-73.92959, 40.74327])
    .setPopup(popup12)
    .addTo(map);
//Frank Sinatra High School
const marker13 = new mapboxgl.Marker({
    color: 'orange',
})
    .setLngLat([-73.92518, 40.75612])
    .setPopup(popup13)
    .addTo(map);
//Queensbridge Park
const marker14 = new mapboxgl.Marker({
    color: 'green',
})
    .setLngLat([-73.94856, 40.75625])
    .setPopup(popup14)
    .addTo(map);
