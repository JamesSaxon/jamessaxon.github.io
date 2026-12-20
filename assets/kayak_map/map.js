---
# Front matter (empty) so Jekyll fills in the CARTO key from _config.yml.
---
var pt_style = {
  radius: 4,
  fillColor: "#FFF",
  color: "#000",
  weight: 2,
  opacity: 1,
  fillOpacity: 1
};

function line_style(feature) {

  color = feature.properties["complete"] ? "#4DA" : "#A44";

  return {
    weight: 3,
    color: color,
    opacity: 1,
  };
}

// lightbox.start($(document.getElementById("wc06")))

var map = L.map('map', { center: [41.850, -87.6348],
                gestureHandling: true, zoomControl: false,
                zoomSnap: 0.25, minZoom: 9, maxZoom: 18});

var zoomHome = L.Control.zoomHome({zoomHomeIcon: 'home'});
// zoomHome.addTo(map);

var pic_icon = L.icon({iconUrl: 'attraction-11.svg', iconSize: [15, 15], iconAnchor: [ 8,  8]});

var hazard_icon = L.icon({iconUrl: 'hazard.svg', iconSize: [15, 15], iconAnchor: [ 8,  8]});
var landing_icon = L.icon({iconUrl: 'landing.svg', iconSize: [15, 15], iconAnchor: [ 8,  8]});
var landing_unv_icon  = L.icon({iconUrl: 'landing_unverified.svg', iconSize: [15, 15], iconAnchor: [ 8,  8]});

map.createPane('labels');
map.getPane('labels').style.zIndex = 650;
map.getPane('labels').style.pointerEvents = 'none';

var base   = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png?key={{ site.carto_basemaps_key }}').addTo(map);
var labels = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png?key={{ site.carto_basemaps_key }}', {pane: 'labels'}).addTo(map);


var paths  = new L.GeoJSON.AJAX("/assets/kayak_map/kayak.geojson", {style : line_style});

paths.on('data:loaded', function() { 

  map.fitBounds(paths.getBounds(), {padding : [100, 100]});
  map.setMaxBounds(map.getBounds());

  map.fitBounds(paths.getBounds(), {padding : [50, 50]});
  paths.eachLayer(function(l) { l.bringToBack(); });

  map.options.minZoom = map.getZoom() + 0.25;

  zoomHome.addTo(map);

});

paths.addTo(map);

intro = introJs();
intro.setOptions({
  tooltipClass: "intro_tour",
  overlayOpacity: 0.45,
  showStepNumbers: false,
  exitOnOverlayClick: true,
  showBullets: false,
  showButtons: true,
  skipLabel: "X",
  doneLabel: "X",
  prevLabel: "≪",
  nextLabel: "≫",
});


intro = intro.onafterchange(function() {

  pics.eachLayer(function(l) { 
    if (intro._currentStep == l.feature.properties["n"]) {
      latlng = l._latlng;
      map.setView(latlng, 16, {animate: true, duration: 1, easeLinearity: 0.25});
    }
  });
});


var pics   = new L.GeoJSON.AJAX("/assets/kayak_map/pics.geojson", { 
                                  pointToLayer: function (feature, latlng) {
                                    return L.marker(latlng, {icon: pic_icon});}});


pics.on("click", function (evt) {

  props  = evt.layer.feature.properties;


  latlng = evt.layer._latlng;
  map.setView(latlng, 16, {animate: true, duration: 1, easeLinearity: 0.25});

  intro.start();

  if (props["n"]) {
    intro.goToStep(props["n"]+1)
  }

});



pics.on('data:loaded', function() { 

  var step_dict = {}
  var step_list = [];

  last_img = "";
  pics.eachLayer(function(l) { 
    pl = l.feature.properties;

    step_dict[pl["n"]]  = "<img onload=intro.refresh(); src='/assets/kayak_map/pics/" + pl["file"] + "' id=mypic />";
    step_dict[pl["n"]] += "<p>" + pl["comment"] + "</p>";

    // load, but do not disply, on the last one...
    if (pl["n"]) step_dict[pl["n"]-1] += "<img style='display: none;' src='/assets/kayak_map/pics/" + pl["file"] + "' />";

    // similarly for the next...
    if (last_img) step_dict[pl["n"]] += "<img style='display: none;' src='/assets/kayak_map/pics/" + last_img + "' />";
    last_img = pl["file"];

  });

  for (var step in step_dict) {
    step_list.push({ intro: step_dict[step]});
  }

  intro.setOption("steps", step_list);

});

pics.addTo(map);


var legend = L.control({position: 'bottomleft'});
legend.onAdd = function (map) {

  var div = L.DomUtil.create('div', 'info legend');

  table  = '<table id="legend_table">';
  table += '<tr><td class="legend cblock" style="background: #4DA"></td><td>Complete</td></tr>';
  table += '<tr><td class="legend cblock" style="background: #A44"></td><td>Incomplete</td></tr>';
  table += '<tr><td><img src=attraction-11.svg height=15px></td><td>Pictures</td></tr>';
  table += '<tr><td><img src=landing.svg height=15px></td><td>Access</td><td><input type="checkbox" id="access_check"/></td></tr>';
  table += '<tr><td><img src=hazard.svg  height=15px></td><td>Hazard</td><td><input type="checkbox" id="hazard_check"/></td></tr>';
  table += '</table>'

  div.innerHTML = table;

  return div;
};

legend.addTo(map);

access_check = document.getElementById("access_check");
hazard_check = document.getElementById("hazard_check");

var hazard = null;
var hazard = new L.GeoJSON.AJAX("/assets/kayak_map/hazards.geojson", { 
                                  pointToLayer: function (feature, latlng) {
                                    return L.marker(latlng, {icon: hazard_icon});
                                  }});
    
hazard.bindPopup(function(evt) { 
    return "<p><b><font color=red>Hazard:</br>" + evt.feature.properties["name"] + "</b></font></p>";
});
    
function toggle_hazard () {

  if (hazard_check.checked) hazard.addTo(map);
  else hazard.removeFrom(map);

}



var access = new L.GeoJSON.AJAX("/assets/kayak_map/landings.geojson", { 
                                  pointToLayer: function (feature, latlng) {
                                    if (feature.properties.verified)
                                      return L.marker(latlng, {icon: landing_icon});
                                    return L.marker(latlng, {icon: landing_unv_icon});
                                  }});
    
access.bindPopup(function(evt) { 
  if (evt.feature.properties.verified)
    return "<b>" + evt.feature.properties["name"] + "</b>";
  return "Unverified: " + evt.feature.properties["name"];
});

    
function toggle_access () {

  if (access_check.checked) access.addTo(map);
  else access.removeFrom(map);

}

access_check.onchange = toggle_access;
hazard_check.onchange = toggle_hazard;


function in_frame () {
  try {
    return window.self !== window.top;
  } catch (e) {
    return true;
  }
}

var is_in_frame = in_frame();

var go_to_fullscreen = L.control({position: 'topright'});

go_to_fullscreen.onAdd = function (map) {
	this._div = L.DomUtil.create('div', 'info legend');
	this._div.innerHTML = '<a href="/assets/kayak_map/" target="_blank">Full Screen &#x27A1;</a>';
	return this._div;
};

if (is_in_frame) go_to_fullscreen.addTo(map);


