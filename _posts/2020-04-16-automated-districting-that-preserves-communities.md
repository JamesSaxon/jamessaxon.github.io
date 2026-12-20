---
layout: post
author: Jamie Saxon
title: Automated Districting that Preserves "Communities of Interest"
date: 2020-04-16
categories: districting
custom_css:
  - neighborhoods
  - communities
---

The 2016 election saw unprecedented foreign interference in American elections. These affronts&nbsp;&mdash; whether by misinformation or outright hacking&nbsp;&mdash; have by no means abided. Unfortunately, 2020 witnessed domestic attacks on free elections and democratic principles that are bolder and in many respects even more insidious. The strategems are legion: facetious voter ID laws, strategically under-resourced polls, disenfranchisement of huge swaths of the electorate, and of course the partisan perversion of legislative districts: gerrymandering.

In June 2019, the Supreme Court definitively dropped the reins on partisan gerrymandering of Federal districts. Congress has the Constitutional authority – and responsibility – to do away with partisan districting. It must be forced to do so. One strategy for this would be to mandate automated districting. Here's how it would work.

At 2018 meeting of the American Association of Geographers, Eric Holder gave a speech on the fight against gerrymandering he's leading with Arnold Schwarzenegger. Before he escaped at the end, I asked him what factors he would ideally want considered in statewide plans. His answer: equipopulous, contiguous, compact districts, whose boundaries respected existing political subdivisions and communities of interest.

I had just written a [paper](https://doi.org/10.1017/pan.2019.45), documenting strategies for generating statewide maps that respected equipopulation and contiguity while optimizing for spatial compactness. In [new work](/assets/papers/saxon-districting-communities.pdf), I show how that project can be extended to target the Attorney General's final objective, deference for existing communities. The approach is straightforward. One simply manipulates the areas or perimeters of the geography to elevate existing jurisdictional boundaries into physical space. For example, if the "political subdivisions" you care about are counties, you'd just shrink each county towards its center – try adjusting the slider:

<figure class="figure">
  <div id="mapC"></div>
  <figcaption class="figure-caption text-center">The map shows the counties of <span id="statecapspanC">Pennsylvania</span>, scaled by a factor of <span id="scalecapspanC">1.0</span>. By adjusting the slider, the physical scaling can be increased or relaxed; other states can be chosen in the drop-down.</figcaption>
</figure>

If you then generated "spatially compact" districts, where constituents lived close to one another, the computer will tend to avoid the empty spaces that you've created, gaping between the counties. This strategy provides a sliding scale between physical compactness and preserving communities: the more you shrink the communities, the more they will tend to be assigned to the same Congressional district. You can see this visually below or, more formally, in this [working paper](/assets/papers/saxon-districting-communities.pdf).

<figure class="figure">
  <div id="mapD"></div>
  <figcaption class="figure-caption text-center">
    The map shows the counties of 
    <span id="statecapspanD">Pennsylvania</span>
    outlined in <font color="blue">blue</font>.
    A statewide plan automatically generated from a geometry scaled by 
    a factor of <span id="scalecapspanD">1.0</span> is shown in 
    <font color="red">red</font> with white outlines.
    By adjusting the slider,
    the physical scaling can be increased or relaxed;
    stronger scaling (lower numbers) tends to align district boundaries
    with county lines.
    Other states can be chosen in the drop-down.
  </figcaption>
</figure>

This strategy is very general. If you care about townships in addition to counties, you can successively shrink the townships and then the counties that contain them. This works for any set of hierarchically "nested" geographies. Above, I described compactness as the distance between people. Another common approach is to consider the ratios of areas to the squares of the perimeters; this rewards maps with short and direct boundaries. To apply the "scaling" method, one would simply rescale the perimeters according to how "bad" it would be to cut them. For example, a meandering river might make for a long perimeter while separating two communities that are in fact culturally or economically separate. Culturally, that might be an optimal boundary. If so, one could rescale that length of the perimeter to "encourage" an automated optimization to follow that path, despite its physical length. It's worth acknowledging that this method works less well for "communities of interest" that are not initially contiguous or compact. Physical scaling doesn't isolate them from their neighbors. In important ways, these manipulation of physical geographies to reflect nonphysical attributes is related to cartograms.

In short, this method completes the "suite" of methods needed for traditional districting principles: equipopulation, contiguity, compactness, and a respect for existing communities. These methods aren't perfect but they're very good and they could be further refined. They offer nonpartisan statewide maps, optimized for the objectives we claim to care about. In 1972, then-Governor Ronald Reagan opined that "there is only one way to do reapportionment — feed into the computer all of the factors except political registration." Today, the computer can do it. Can *we*?

Congress has total control over the districting process. Article 1, Section 4 of the Constitution gives it the power to simply do away with partisan districting, and send the process to the computer. To pass this bill, a clear proposal is needed that normal people can understand. Here is what the districting requirements looked like back in 1901, when Congress was using its Article 1, Section 4 powers:

<img src="/assets/img/districting/1901_hlt.png" width="95%" class="img-responsive img-text" style="display: block; margin: 0 auto;" alt="1901 Apportionment Act, Section 3: That in each State entitled under this apportionment, the number to which such State may be entitled in the Fifty-eight and each subsequent Congress shall be elected by districts composed of contiguous and compact territory and containing as nearly as practical an equal number of inhabitants. The said districts shall be equal to the number of Representatives to which such State may be entitled in Congress, no one district electing more than one Representative.">

Readable! These are great requirements, but the word "compact" is ambiguous. There are many competing definitions, and while they all have similar basic intent and effect, one should be chosen. More-precise language would be: "The districts shall be defined to minimize the distance between co-constituents." If you also care about split counties you could add, "after scaling counties by a factor of 2/3."

Republicans control a majority of state legislatures, and they have used this power to entrench their majorities in state Congressional delegations. So long as their control continues, they will not voluntarily relinquish the power. To enact non-partisan districts nationwide in 2022, Democrats will need the bill to pass both the House and the Senate. To do this, they needed all four toss-ups votes in the Senate — North Carolina, Colorado, Arizona, and Maine — as well as the tie-breaking Vice-President. They didn't get this, and they are unlikely to win both seats in Georgia. But every Senator should be forced to take a stand for or against fair districts. Candidates for office who will not commit to democratic principles simply cannot hold the public trust. The best way to do this is with specific, straightforward, debatable language that voters can understand. The Democrats' [Fair Districts Pledge](https://democraticredistricting.com/fair-districts-pledge/) does not achieve that. There is no precise, proposed solution. For that reason, it does not bind the Democrats themselves to a policy that voters can evaluate and hold *them* to.

The Supreme Court has thrown responsibility for fair districts squarely in the lap of Congress, where the founders intended it to lie. Tools for computionally-automated districting are sophisticated enough to allow for meaningful, reasoned debate over the values that we express through maps. Now more than ever, Americans must demand that their representatives enshrine their highest values in the Democratic process.

<!-- Leaflet CSS -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.2.0/dist/leaflet.css" 
      integrity="sha512-M2wvCLH6DSRazYeZRIm1JnYyh22purTM+FDB5CsyxtQJYeKq83arPe5wgbNmcFXGqiSH2XR8dT/fJISVA1r/zQ==" 
      crossorigin=""/>

<!-- Leaflet JS -->
<script src="https://unpkg.com/leaflet@1.2.0/dist/leaflet.js" 
        integrity="sha512-lInM/apFSqyy1o6s89K4iQUKg6ppXEgsVxT35HbzUupEVRh2Eu9Wdl4tHj7dZO0s1uvplcYGmt3498TtHq+log==" 
        crossorigin=""></script>

<!-- Leaflet AJAX Plugin -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet-ajax/2.1.0/leaflet.ajax.min.js"></script>

<!-- Leaflet Gesture Handling -->
<link rel="stylesheet" href="//unpkg.com/leaflet-gesture-handling/dist/leaflet-gesture-handling.min.css" type="text/css">
<script src="https://unpkg.com/leaflet-gesture-handling"></script>

<!-- Map Sync -->
<script src="https://cdn.jsdelivr.net/npm/leaflet.sync@0.2.4/L.Map.Sync.min.js"></script>

<script type="text/javascript" src="/assets/scaled_counties_disticting_map/colormaps.js"></script>

<script type="text/javascript">

  var mapC = L.map('mapC', { center: [41.008372660408384, -77.60719193742236],
                             attributionControl: false, 
                             gestureHandling: true, worldCopyJump: true,
                             zoom: 7.5, minZoom: 6, maxZoom: 16, zoomSnap: 0.5, zoomControl: false });

  var mapD = L.map('mapD', { center: [41.008372660408384, -77.60719193742236],
                             attributionControl: false, 
                             gestureHandling: true, worldCopyJump: true,
                             zoom: 7.5, minZoom: 6, maxZoom: 16, zoomSnap: 0.5, zoomControl: false });

  [mapC, mapD].forEach( function(m) {
    m.createPane('labels');
    m.getPane('labels').style.zIndex = 1000;
    m.getPane('labels').style.pointerEvents = 'none';

    L.control.attribution({position: 'bottomleft'}).addTo(m);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key={{ site.carto_basemaps_key }}').addTo(m);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png?key={{ site.carto_basemaps_key }}', {pane: 'labels'}).addTo(m);

  } );


	var scaleC = 1.0;
  var geojsonC = {};
  [1.00, 0.95, 0.90, 0.85, 0.80, 0.75, 0.70, 0.65, 0.60, 0.55, 0.50].forEach( function(s) {

    this_style = styleC;
    if (s != scaleC) this_style = hidden_styleC;

    geojsonC[s] = new L.GeoJSON.AJAX("/assets/scaled_counties_disticting_map/pa/co/" + s.toFixed(2) + ".geojson",
                                     {style : this_style, onEachFeature : onEachFeatureC});
    geojsonC[s].addTo(mapC);

    geojsonC[s].on('data:loaded', function() {

      if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
        for (var lid in geojsonC[1.00]._layers) { 
          geojsonC[1.00]._layers[lid].bringToFront();
        }
      }

    });

  });

  geojsonC[1.00].on('data:loaded', function() {

    mapC.setMaxBounds(null);
    mapC.fitBounds(geojsonC[1.00].getBounds().pad(0.15), {animate: false});
    mapC.setMaxBounds(geojsonC[1.00].getBounds().pad(0.5));

  });


  var statectrlC = L.control({position: 'topright'});

  statectrlC.onAdd = function (mapC) {

    var div = L.DomUtil.create('div', 'info legend');
  
    state_select = '<select class="legend state_sel" id="state_selectC">' + 
                   '  <option value="md">Maryland</option>' + 
                   '  <option value="nc">North Carolina</option>' + 
                   '  <option value="pa" selected>Pennsylvania</option>' + 
                   '</select><br>';
  
    div.innerHTML = state_select;

  	return div;
  };

  statectrlC.addTo(mapC);

  statectrlC.getContainer().addEventListener('mouseover', function () {
      mapC.dragging.disable();
  });

  statectrlC.getContainer().addEventListener('mouseout', function () {
      mapC.dragging.enable();
  });


  var scalectrlC = L.control({position: 'bottomright'});

  scalectrlC.onAdd = function (mapC) {

  	var div = L.DomUtil.create('div', 'info legend');

  	slider = '<div id="scalecontainerC"><span id="scalespanC">Scale:&nbsp;1.00</span>';
    slider = slider + '<input type="range" min="0.5" max="1.0" value="1.0" step="0.05" class="slider" id="scalerangeC"></div>';

    div.innerHTML = slider;

  	return div;
  };

  scalectrlC.addTo(mapC);

  scalectrlC.getContainer().addEventListener('mouseover', function () {
      mapC.dragging.disable();
  });

  scalectrlC.getContainer().addEventListener('mouseout', function () {
      mapC.dragging.enable();
  });

  var sliderC = document.getElementById("scalerangeC");

  function styleC(feature) {

  	return {
  		weight: 2,
  		color: 'white',
      fillColor: 'blue',
  		opacity: 0.6,
  		fillOpacity: 0.3,
  	};
  }

  function hidden_styleC(feature) {

  	return {
  		weight: 2,
  		color: 'white',
      fillColor: 'blue',
  		opacity: 0,
  		fillOpacity: 0,
  	};
  }


  function highlightFeatureC(e) {

  	var layer = e.target;
    if (scaleC != layer.feature.properties["scale"]) return;

  	if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
  		layer.bringToFront();
  	}

  	layer.setStyle({
  		weight: 3,
      opacity: 1,
  		fillOpacity: 0.4
  	});


  }

  function resetHighlightC(e) {

  	var layer = e.target;
    if (scaleC != layer.feature.properties["scale"]) return;

  	layer.setStyle({
  		weight: 2,
  		opacity: 0.6,
  		fillOpacity: 0.3
  	});

  }

  function onEachFeatureC(feature, layer) {
      layer.on({
        mouseover: highlightFeatureC,
        mouseout: resetHighlightC,
    });
  }

  var scalespanC = document.getElementById("scalespanC");
  var scale_capspanC = document.getElementById("scalecapspanC");

  scalespanC.innerHTML = 'Scale: ' + parseFloat(sliderC.value).toFixed(2);
   
  sliderC.oninput = function() {

    scaleC = parseFloat(sliderC.value);
    scalespanC.innerHTML = 'Scale: ' + scaleC.toFixed(2);
    scale_capspanC.innerHTML = scaleC.toFixed(2);

    for (var key in geojsonC) {
      if (scaleC == key) {
        geojsonC[key].setStyle(styleC);

        for (var lid in geojsonC[key]._layers) { 
          l = geojsonC[key]._layers[lid];

  	      if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
  	    	  l.bringToFront();
  	      }
        }

      } else geojsonC[key].setStyle(hidden_styleC);
    }

  }

	var stateC = "pa"

  var state_selectC = document.getElementById("state_selectC");
  var state_capspanC = document.getElementById("statecapspanC");
  state_selectC.onchange = function() {

		stateC = state_selectC.value;

    if (stateC == "md") state_capspanC.innerHTML = "Maryland";
    if (stateC == "nc") state_capspanC.innerHTML = "North Carolina";
    if (stateC == "pa") state_capspanC.innerHTML = "Pennsylvania";

    [1.00, 0.95, 0.90, 0.85, 0.80, 0.75, 0.70, 0.65, 0.60, 0.55, 0.50].forEach( function(s) {

      this_style = styleC;
      if (s != scaleC) this_style = hidden_styleC;

      geojsonC[s].removeFrom(mapC);
      geojsonC[s] = new L.GeoJSON.AJAX("/assets/scaled_counties_disticting_map/" + stateC + "/co/" + s.toFixed(2) + ".geojson",
                                       {style : this_style, onEachFeature : onEachFeatureC});
      geojsonC[s].addTo(mapC);


      geojsonC[s].on('data:loaded', function() {

        for (var lid in geojsonC[scaleC]._layers) { 
          l = geojsonC[scaleC]._layers[lid];

  	      if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
  	    	  l.bringToFront();
  	      }
        }
      });

    });

    geojsonC[1.00].on('data:loaded', function() {

      mapC.setMaxBounds(null);
      mapC.fitBounds(geojsonC[1.00].getBounds().pad(0.15), {animate: false});
      mapC.setMaxBounds(geojsonC[1.00].getBounds().pad(0.5));
      
    });

	
	}

	var scaleD = 1.0;

  var geojsonDC = new L.GeoJSON.AJAX("/assets/scaled_counties_disticting_map/pa/co/1.00.geojson",
                                     { style : { weight: 1, color: 'blue', opacity: 1, fillOpacity: 0 }, 
                                       interactive: false });
  geojsonDC.addTo(mapD);


  geojsonDC.on('data:loaded', function() {

    mapD.setMaxBounds(null);
    mapD.fitBounds(geojsonDC.getBounds().pad(0.15), {animate: false});
    mapD.setMaxBounds(geojsonDC.getBounds().pad(0.5));
    
  });

  var geojsonD = {};
  [1.00, 0.90, 0.80, 0.70, 0.60, 0.50].forEach( function(s) {

    this_style = styleD;
    if (s != scaleD) this_style = hidden_styleD;

    geojsonD[s] = new L.GeoJSON.AJAX("/assets/scaled_counties_disticting_map/pa/cd/" + s.toFixed(2) + ".geojson",
                                     {style : this_style, onEachFeature : onEachFeatureD})
    geojsonD[s].addTo(mapD);

    geojsonD[s].on('data:loaded', function() {

      for (var lid in geojsonD[scaleD]._layers) { 
        l = geojsonD[scaleD]._layers[lid];

  	    if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
  	  	  l.bringToFront();
  	    }
      }

      for (var lid in geojsonDC._layers) { 
        l = geojsonDC._layers[lid];

  	    if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
  	  	  l.bringToFront();
  	    }
      }
    });

  });


  var statectrlD = L.control({position: 'topright'});

  statectrlD.onAdd = function (mapD) {

    var div = L.DomUtil.create('div', 'info legend');
  
    state_select = '<select class="legend state_sel" id="state_selectD">' + 
                   '  <option value="md">Maryland</option>' + 
                   '  <option value="nc">North Carolina</option>' + 
                   '  <option value="pa" selected>Pennsylvania</option>' + 
                   '</select><br>';
  
    div.innerHTML = state_select;

  	return div;
  };

  statectrlD.addTo(mapD);

  statectrlD.getContainer().addEventListener('mouseover', function () {
      mapD.dragging.disable();
  });

  statectrlD.getContainer().addEventListener('mouseout', function () {
      mapD.dragging.enable();
  });


  var scalectrlD = L.control({position: 'bottomright'});

  scalectrlD .onAdd = function (mapD) {

  	var div = L.DomUtil.create('div', 'info legend');

  	slider = '<div id="scalecontainerD"><span id="scalespanD">Scale:&nbsp;1.00</span>';
    slider = slider + '<input type="range" min="0.5" max="1.0" value="1.0" step="0.10" class="slider" id="scalerangeD"></div>';

    div.innerHTML = slider;

  	return div;
  };

  scalectrlD.addTo(mapD);

  scalectrlD.getContainer().addEventListener('mouseover', function () {
      mapD.dragging.disable();
  });

  scalectrlD.getContainer().addEventListener('mouseout', function () {
      mapD.dragging.enable();
  });

  var sliderD = document.getElementById("scalerangeD");

  function styleD(feature) {

  	return {
  		weight: 4,
  		color: 'white',
      fillColor: 'red',
  		opacity: 1,
  		fillOpacity: 0.3,
  	};
  }

  function hidden_styleD(feature) {

  	return {
  		weight: 4,
  		color: 'white',
      fillColor: 'red',
  		opacity: 0,
  		fillOpacity: 0,
  	};
  }


  function highlightFeatureD(e) {

  	var layer = e.target;
    if (scaleD != layer.feature.properties["scale"]) return;

  	layer.setStyle({ fillOpacity: 0.4 });
  }

  function resetHighlightD(e) {

  	var layer = e.target;
    if (scaleD != layer.feature.properties["scale"]) return;

  	layer.setStyle({ fillOpacity: 0.3 });
  }

  function onEachFeatureD(feature, layer) {
    layer.on({
      mouseover: highlightFeatureD,
      mouseout: resetHighlightD,
    });
  }

  var scalespanD = document.getElementById("scalespanD");
  var scale_capspanD = document.getElementById("scalecapspanD");

  scalespanD.innerHTML = 'Scale: ' + parseFloat(sliderD.value).toFixed(2);
   
  sliderD.oninput = function() {

    scaleD = parseFloat(sliderD.value);
    scalespanD.innerHTML = 'Scale: ' + scaleD.toFixed(2);
    scale_capspanD.innerHTML = scaleD.toFixed(2);

    for (var key in geojsonD) {
      if (scaleD == key) {
        geojsonD[key].setStyle(styleD);

        for (var lid in geojsonD[key]._layers) { 
          l = geojsonD[key]._layers[lid];

  	      if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
  	    	  l.bringToFront();
  	      }
        }

      } else geojsonD[key].setStyle(hidden_styleD);
    }

    if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
      for (var lid in geojsonDC._layers) { 
        geojsonDC._layers[lid].bringToFront();
      }
    }
  }

	var stateD = "pa"

  var state_selectD = document.getElementById("state_selectD");
  var state_capspanD = document.getElementById("statecapspanD");

  state_selectD.onchange = function() {

		stateD = state_selectD.value;

    if (stateD == "md") state_capspanD.innerHTML = "Maryland";
    if (stateD == "nc") state_capspanD.innerHTML = "North Carolina";
    if (stateD == "pa") state_capspanD.innerHTML = "Pennsylvania";

    geojsonDC.removeFrom(mapD);
    geojsonDC = new L.GeoJSON.AJAX("/assets/scaled_counties_disticting_map/" + stateD + "/co/1.00.geojson",
                                     { style : { weight: 1, color: 'blue', opacity: 1, fillOpacity: 0 }});
    geojsonDC.addTo(mapD);

    geojsonDC.on('data:loaded', function() {

      mapD.setMaxBounds(null);
      mapD.fitBounds(geojsonDC.getBounds().pad(0.15), {animate: false});
      mapD.setMaxBounds(geojsonDC.getBounds().pad(0.5));

    });


    [1.00, 0.90, 0.80, 0.70, 0.60, 0.50].forEach( function(s) {

      this_style = styleD;
      if (s != scaleD) this_style = hidden_styleD;

      geojsonD[s].removeFrom(mapD);
      geojsonD[s] = new L.GeoJSON.AJAX("/assets/scaled_counties_disticting_map/" + stateD + "/cd/" + s.toFixed(2) + ".geojson", {style : this_style});
      geojsonD[s].addTo(mapD);

      geojsonD[s].on('data:loaded', function() {

        for (var lid in geojsonDC._layers) { 
          l = geojsonDC._layers[lid];

  	      if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
  	    	  l.bringToFront();
  	      }
        }
      });

    });
	
	}

</script>
