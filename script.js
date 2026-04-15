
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
    zoom: 13, // initial zoom level, 0 is the world view, higher values zoom in
    center: [-73.9409768, 40.7472734] // center the map on this longitude and latitude

});
//The New York Irish Center
const marker1 = new mapboxgl.Marker()
    .setLngLat([-73.9555789, 40.7420884])
    .addTo(map);
//CultureLab
const marker2 = new mapboxgl.Marker()
    .setLngLat([-73.95705, 40.7474966])
    .addTo(map);