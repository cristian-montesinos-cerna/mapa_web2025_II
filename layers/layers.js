var wms_layers = [];

var format_Departamento_0 = new ol.format.GeoJSON();
var features_Departamento_0 = format_Departamento_0.readFeatures(json_Departamento_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_0.addFeatures(features_Departamento_0);
var lyr_Departamento_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_0, 
                style: style_Departamento_0,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_0.png" /> Departamento'
            });

lyr_Departamento_0.setVisible(true);
var layersList = [lyr_Departamento_0];
lyr_Departamento_0.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'Nombre del Departamento', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'Videos': 'Video Informativo', 'Wiki': 'Informacion del Departamento', 'Imagen': 'Ubicacion del Departamento', });
lyr_Departamento_0.set('fieldImages', {'fid': 'Hidden', 'NOMBDEP': 'TextEdit', 'COUNT': 'Hidden', 'FIRST_IDDP': 'Hidden', 'HECTARES': 'Hidden', 'Videos': 'TextEdit', 'Wiki': 'TextEdit', 'Imagen': 'ExternalResource', });
lyr_Departamento_0.set('fieldLabels', {'NOMBDEP': 'header label - always visible', 'Videos': 'header label - always visible', 'Wiki': 'header label - always visible', 'Imagen': 'header label - always visible', });
lyr_Departamento_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});