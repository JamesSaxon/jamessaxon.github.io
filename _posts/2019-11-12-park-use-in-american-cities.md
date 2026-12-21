---
layout: post
author: Jamie Saxon
title: Traditional Models of Park Availability Poorly Reflect Actual Access
date: 2019-11-12
categories: parks
custom_css:
  - neighborhoods
  - parks
---

*Note from the future: This was a long project while at UChicago, using cell phone data to measure park use.  It resulted in two papers. The first performed the measurement and showed the [limitations of traditional measures of park access][park-use-pdf]. The second, with colleagues from the psychology department, looked at the [relationships between park use, street activity and crime][psych-parks-pub].*

{% comment %}
James Saxon, [Empirical Measures of Park Use in American Cities, and the Demographic Biases of Spatial Models][park-use-pdf]. <i>Geographical Analysis</i>, 2020. ([Published version][park-use-pub])

Kathryn E. Schertz, <i>James Saxon</i>, et al., [Neighborhood Street Activity and Greenspace Usage Uniquely Contribute to Predicting Crime][psych-parks-pub]. <i>npj Urban Sustainability</i>, 2021.
{% endcomment %}

Parks improve mental and physical health by nurturing social cohesion and enabling physical activity. City planners have a professional and ethical responsibility to provide public goods equitably. So who gets parks?

Park access has traditionally been evaluated using constructed variables of potential access: distance buffers or gravity models. These models have major limitations. They ignore commutes and other more intricate mobility behaviors. Their parameters are rarely if ever calibrated. Results are sensitive to these parameters, as well as to the choice of models, and assumptions made in defining distances, entry points, and land use. The (interactive) map below illustrates how different models lead to different conclusions about the relative accessibility of parks in the twenty largest American cities&nbsp;&mdash; and how those models differ from true visitation rates.

<div id="mapP"></div>

In this paper, I use a dataset of smartphone locations to identify actual park visits. Using these data, I calibrate existing models and evaluate their performance. Both potential, spatial acccess to parks and realized use are lower in Black or Hispanic than non-minority neighborhoods. However, even controlling for potential access, realized use in minority neighborhoods is lower than expected. In other words: the existing models are not just imprecise, they are systematically biased.

This study underscores the need to consider multiple barriers of access when evaluating public resource accessibility. It highlights the potential of new forms of "big data" in describing urban space and evaluating the provision and use of public resources.

{% comment %}
For more details&nbsp;&mdash; but still less than the paper!&nbsp;&mdash; see this blog post at Carto.
{% endcomment %}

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

<script type="text/javascript" src="/assets/park_use_map/colormaps.js"></script>

<style type="text/css">
  #mapP { margin: 25px 0; width: 100%; height: 70vh; }
</style>

<script type="text/javascript">

  var mapP = L.map('mapP', { center: [40.70979201243498, -73.97781372070314], 
                             gestureHandling: true, 
                             zoom: 10, minZoom: 9, maxZoom: 16, zoomSnap: 0.5, zoomControl: false });

  [mapP].forEach( function(m) {
    m.createPane('labels');
    m.getPane('labels').style.zIndex = 650;
    m.getPane('labels').style.pointerEvents = 'none';
  } );

  var variable = "npark_Q";
  var baseP        = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key={{ site.carto_basemaps_key }}').addTo(mapP);
  var geojsonP     = new L.GeoJSON.AJAX("/assets/park_use_map/new_york.geojson", {style : style, onEachFeature : onEachFeature})

  geojsonP.addTo(mapP);
  geojsonP.on('data:loaded', function() {

    mapP.setMaxBounds(geojsonP.getBounds());
    mapP.fitBounds(geojsonP.getBounds());

  });

  var baseP_labels = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png?key={{ site.carto_basemaps_key }}',
                                 {pane: 'labels'}).addTo(mapP);

  var legend = L.control({position: 'topleft'});

  legend.onAdd = function (mapP) {

    var div = L.DomUtil.create('div', 'info legend');
  
    var labels = [];
    colors.forEach( function(v) {
      labels.push('<tr>' + 
          '<td class="legend cblock" style="background:' + v.color + '"></td>' +
          '<td class="ltext">' + v.label + '</td></tr>');
    });

    var city_options = []
    cities.forEach( function (c) {
      city_options.push('<option value="' + c + '">' + toTitleCase(c.replace("_", " ")) + '</option>');
    });

    city_select = '<select class="legend leg_sel" id="city_select">' + city_options.join("\n") + '</select><br>';
  
    leg_select = '<select class="legend leg_sel" id="var_select">' + 
                 '  <option value="npark_Q" selected>Actual Use</option>' + 
                 '  <option value="itx1.00_area_Q">Buffer (R = 1&nbsp;km)</option>' + 
                 '  <option value="grav1.00_Q">Gravity (α = 1)</option>' + 
                 '  <option value="dsteps_fit_Q">GEE FE Fit</option>' + 
                 '  <option value="distance_fit_Q">GEE Dist. Fit</option>' + 
                 '</select><br>';
  
    title = '<h3 id="access_header">Park Access</h3>\n';
    table = '<table id="legend_table">' + labels.join('') + '</table>'

    div.innerHTML = title + '<hr>' + city_select + leg_select + '<hr>' + table;
  
    return div;
  };

  legend.addTo(mapP);
  
  legend.getContainer().addEventListener('mouseover', function () {
      mapP.dragging.disable();
      on_control = true;
  });
  
  legend.getContainer().addEventListener('mouseout', function () {
      mapP.dragging.enable();
      on_control = false;
  });

  var var_select = document.getElementById("var_select");
  var_select.onchange = function() { 
    variable = var_select.value;
    geojsonP.eachLayer(
      function (layer) {  
        val = 4-layer.feature.properties[variable];
        layer.setStyle({fillColor: colors[val].color});
      }
    );
  };

  var city_select = document.getElementById("city_select");
  city_select.onchange = function() { 
    city = city_select.value;

    geojsonP.removeFrom(mapP);

    geojsonP = new L.GeoJSON.AJAX("/assets/park_use_map/" + city + ".geojson", {style : style, onEachFeature : onEachFeature});
    geojsonP.addTo(mapP);
    geojsonP.on('data:loaded', function() {
      mapP.setMaxBounds(geojsonP.getBounds());
      mapP.fitBounds(geojsonP.getBounds());
    });

  };

</script>

[park-use-pdf]: /assets/papers/saxon-park-use.pdf
[park-use-pub]: https://onlinelibrary.wiley.com/doi/10.1111/gean.12265
[psych-parks-pub]: https://www.nature.com/articles/s42949-020-00005-7
