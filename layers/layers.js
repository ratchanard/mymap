var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_priv_hos2_1 = new ol.format.GeoJSON();
var features_priv_hos2_1 = format_priv_hos2_1.readFeatures(json_priv_hos2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_priv_hos2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_priv_hos2_1.addFeatures(features_priv_hos2_1);
var lyr_priv_hos2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_priv_hos2_1, 
                style: style_priv_hos2_1,
                popuplayertitle: 'priv_hos (2)',
                interactive: true,
                title: '<img src="styles/legend/priv_hos2_1.png" /> priv_hos (2)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_priv_hos2_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_priv_hos2_1];
lyr_priv_hos2_1.set('fieldAliases', {'id': 'id', 'name': 'name', 'address': 'address', 'dcode': 'dcode', 'tel': 'tel', 'num_bed': 'num_bed', });
lyr_priv_hos2_1.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'address': 'TextEdit', 'dcode': 'TextEdit', 'tel': 'TextEdit', 'num_bed': 'Range', });
lyr_priv_hos2_1.set('fieldLabels', {'id': 'no label', 'name': 'no label', 'address': 'no label', 'dcode': 'no label', 'tel': 'no label', 'num_bed': 'no label', });
lyr_priv_hos2_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});