var cities = ['new_york', 'los_angeles', 'chicago', 'houston', 'phoenix',
              'philadelphia', 'san_antonio', 'san_diego', 'dallas', 'san_jose',
              'austin', 'jacksonville', 'san_francisco', 'columbus', 'fort_worth',
              'indianapolis', 'charlotte', 'seattle', 'denver', 'washington'];

// import matplotlib.pyplot as plt
// ["#{0:02X}{1:02X}{2:02X}".format(*[int(v*255) for v in plt.get_cmap("coolwarm")(ndi/(ndistricts-1))][:3]) for ndi in range(ndistricts)]

var colors = [{"label" : "Good",    "color" : '#00441B'},
              {"label" : " ",        "color" : '#228A44'},
              {"label" : "Average", "color" : '#73C375'},
              {"label" : " ",        "color" : '#C6E8BF'},
              {"label" : "Poor",    "color" : '#F7FCF5'}];

function getColor(d) {

  // console.log(d, cmap[shading]);
  for (var vi in cmap[shading]) {
    if (d >= cmap[shading][vi].lower) {
      return cmap[shading][vi].fill;
    }
  }
  return '#BBB';
}

// https://gist.github.com/SonyaMoisset/aa79f51d78b39639430661c03d9b1058#file-title-case-a-sentence-for-loop-wc-js
var toTitleCase = function (str) {
	str = str.toLowerCase().split(' ');
	for (var i = 0; i < str.length; i++) {
		str[i] = str[i].charAt(0).toUpperCase() + str[i].slice(1);
	}
	return str.join(' ');
};

function onEachFeature(feature, layer) {
  layer.on({
    mouseover: highlightFeature,
    mouseout: resetHighlight,
  });
}


function style(feature) {

  val = 4 - parseInt(feature.properties[variable]);

	return {
		weight: 0.5,
		opacity: 0.6,
		fillOpacity: 0.4,
		color: "black",
    fillColor: colors[val].color
	};
}


function highlightFeature(e) {

	var layer = e.target;

	// info.update(layer.feature.properties);

	layer.setStyle({
	  weight: 2,
	  opacity: 1,
	  fillOpacity: 0.8,
		color: 'black',
		fillOpacity: 1
	});

	if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) { 
		layer.bringToFront();
	}

}

function resetHighlight(e) {

	var layer = e.target;

	layer.setStyle({
		weight: 0.5,
		opacity: 0.6,
		fillOpacity: 0.4,
		color: 'black',
		fillOpacity: 0.5,
	});

	if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
		layer.bringToBack();
	}

}

