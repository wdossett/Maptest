var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Decoupage_UFE_et_AAC_10053_prepped_1 = new ol.format.GeoJSON();
var features_Decoupage_UFE_et_AAC_10053_prepped_1 = format_Decoupage_UFE_et_AAC_10053_prepped_1.readFeatures(json_Decoupage_UFE_et_AAC_10053_prepped_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Decoupage_UFE_et_AAC_10053_prepped_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Decoupage_UFE_et_AAC_10053_prepped_1.addFeatures(features_Decoupage_UFE_et_AAC_10053_prepped_1);
var lyr_Decoupage_UFE_et_AAC_10053_prepped_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Decoupage_UFE_et_AAC_10053_prepped_1, 
                style: style_Decoupage_UFE_et_AAC_10053_prepped_1,
                popuplayertitle: 'Decoupage_UFE_et_AAC_10053_prepped',
                interactive: true,
                title: '<img src="styles/legend/Decoupage_UFE_et_AAC_10053_prepped_1.png" /> Decoupage_UFE_et_AAC_10053_prepped'
            });
var format_Decoupage_UFE_et_AAC_10053_2 = new ol.format.GeoJSON();
var features_Decoupage_UFE_et_AAC_10053_2 = format_Decoupage_UFE_et_AAC_10053_2.readFeatures(json_Decoupage_UFE_et_AAC_10053_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Decoupage_UFE_et_AAC_10053_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Decoupage_UFE_et_AAC_10053_2.addFeatures(features_Decoupage_UFE_et_AAC_10053_2);
var lyr_Decoupage_UFE_et_AAC_10053_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Decoupage_UFE_et_AAC_10053_2, 
                style: style_Decoupage_UFE_et_AAC_10053_2,
                popuplayertitle: 'Decoupage_UFE_et_AAC_10053',
                interactive: true,
                title: '<img src="styles/legend/Decoupage_UFE_et_AAC_10053_2.png" /> Decoupage_UFE_et_AAC_10053'
            });
var format_Decoupage_UFE_et_AAC_10051_prepped_3 = new ol.format.GeoJSON();
var features_Decoupage_UFE_et_AAC_10051_prepped_3 = format_Decoupage_UFE_et_AAC_10051_prepped_3.readFeatures(json_Decoupage_UFE_et_AAC_10051_prepped_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Decoupage_UFE_et_AAC_10051_prepped_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Decoupage_UFE_et_AAC_10051_prepped_3.addFeatures(features_Decoupage_UFE_et_AAC_10051_prepped_3);
var lyr_Decoupage_UFE_et_AAC_10051_prepped_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Decoupage_UFE_et_AAC_10051_prepped_3, 
                style: style_Decoupage_UFE_et_AAC_10051_prepped_3,
                popuplayertitle: 'Decoupage_UFE_et_AAC_10051_prepped',
                interactive: true,
                title: '<img src="styles/legend/Decoupage_UFE_et_AAC_10051_prepped_3.png" /> Decoupage_UFE_et_AAC_10051_prepped'
            });
var format_Decoupage_UFE_et_AAC_10023_prepped_4 = new ol.format.GeoJSON();
var features_Decoupage_UFE_et_AAC_10023_prepped_4 = format_Decoupage_UFE_et_AAC_10023_prepped_4.readFeatures(json_Decoupage_UFE_et_AAC_10023_prepped_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Decoupage_UFE_et_AAC_10023_prepped_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Decoupage_UFE_et_AAC_10023_prepped_4.addFeatures(features_Decoupage_UFE_et_AAC_10023_prepped_4);
var lyr_Decoupage_UFE_et_AAC_10023_prepped_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Decoupage_UFE_et_AAC_10023_prepped_4, 
                style: style_Decoupage_UFE_et_AAC_10023_prepped_4,
                popuplayertitle: 'Decoupage_UFE_et_AAC_10023_prepped',
                interactive: true,
                title: '<img src="styles/legend/Decoupage_UFE_et_AAC_10023_prepped_4.png" /> Decoupage_UFE_et_AAC_10023_prepped'
            });
var format_Decoupage_UFE_et_AAC_10026_prepped_5 = new ol.format.GeoJSON();
var features_Decoupage_UFE_et_AAC_10026_prepped_5 = format_Decoupage_UFE_et_AAC_10026_prepped_5.readFeatures(json_Decoupage_UFE_et_AAC_10026_prepped_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Decoupage_UFE_et_AAC_10026_prepped_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Decoupage_UFE_et_AAC_10026_prepped_5.addFeatures(features_Decoupage_UFE_et_AAC_10026_prepped_5);
var lyr_Decoupage_UFE_et_AAC_10026_prepped_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Decoupage_UFE_et_AAC_10026_prepped_5, 
                style: style_Decoupage_UFE_et_AAC_10026_prepped_5,
                popuplayertitle: 'Decoupage_UFE_et_AAC_10026_prepped',
                interactive: true,
                title: '<img src="styles/legend/Decoupage_UFE_et_AAC_10026_prepped_5.png" /> Decoupage_UFE_et_AAC_10026_prepped'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Decoupage_UFE_et_AAC_10053_prepped_1.setVisible(true);lyr_Decoupage_UFE_et_AAC_10053_2.setVisible(true);lyr_Decoupage_UFE_et_AAC_10051_prepped_3.setVisible(true);lyr_Decoupage_UFE_et_AAC_10023_prepped_4.setVisible(true);lyr_Decoupage_UFE_et_AAC_10026_prepped_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Decoupage_UFE_et_AAC_10053_prepped_1,lyr_Decoupage_UFE_et_AAC_10053_2,lyr_Decoupage_UFE_et_AAC_10051_prepped_3,lyr_Decoupage_UFE_et_AAC_10023_prepped_4,lyr_Decoupage_UFE_et_AAC_10026_prepped_5];
lyr_Decoupage_UFE_et_AAC_10053_prepped_1.set('fieldAliases', {'Superficie': 'Superficie', 'AAC_ALL': 'AAC_ALL', 'BLOC_ALL': 'BLOC_ALL', 'ANNEE': 'ANNEE', 'AAC_v02': 'AAC_v02', 'AAC': 'AAC', 'Superf': 'Superf', 'Location Name': 'Location Name', });
lyr_Decoupage_UFE_et_AAC_10053_2.set('fieldAliases', {'Superficie': 'Superficie', 'AAC_ALL': 'AAC_ALL', 'BLOC_ALL': 'BLOC_ALL', 'ANNEE': 'ANNEE', 'AAC_v02': 'AAC_v02', 'AAC': 'AAC', 'Superf': 'Superf', });
lyr_Decoupage_UFE_et_AAC_10051_prepped_3.set('fieldAliases', {'FID_Bloc_1': 'FID_Bloc_1', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'HECTARES': 'HECTARES', 'ACRES': 'ACRES', 'TOPONYME': 'TOPONYME', 'AAC': 'AAC', 'Année': 'Année', 'Sup': 'Sup', });
lyr_Decoupage_UFE_et_AAC_10023_prepped_4.set('fieldAliases', {'AREA_1': 'AREA_1', 'AAC': 'AAC', 'BLOC': 'BLOC', 'HECTARE': 'HECTARE', 'Annee': 'Annee', 'AAC 1': 'AAC 1', 'superf': 'superf', });
lyr_Decoupage_UFE_et_AAC_10026_prepped_5.set('fieldAliases', {'Id': 'Id', 'AAC': 'AAC', 'Ann�e_d\'': 'Ann�e_d\'', 'Superf': 'Superf', 'Bloc_quin': 'Bloc_quin', 'Location Name': 'Location Name', });
lyr_Decoupage_UFE_et_AAC_10053_prepped_1.set('fieldImages', {'Superficie': '', 'AAC_ALL': '', 'BLOC_ALL': '', 'ANNEE': '', 'AAC_v02': '', 'AAC': '', 'Superf': '', 'Location Name': '', });
lyr_Decoupage_UFE_et_AAC_10053_2.set('fieldImages', {'Superficie': '', 'AAC_ALL': '', 'BLOC_ALL': '', 'ANNEE': '', 'AAC_v02': '', 'AAC': '', 'Superf': '', });
lyr_Decoupage_UFE_et_AAC_10051_prepped_3.set('fieldImages', {'FID_Bloc_1': '', 'AREA': '', 'PERIMETER': '', 'HECTARES': '', 'ACRES': '', 'TOPONYME': '', 'AAC': '', 'Année': '', 'Sup': '', });
lyr_Decoupage_UFE_et_AAC_10023_prepped_4.set('fieldImages', {'AREA_1': 'TextEdit', 'AAC': 'TextEdit', 'BLOC': 'Range', 'HECTARE': 'TextEdit', 'Annee': 'Range', 'AAC 1': 'TextEdit', 'superf': 'TextEdit', });
lyr_Decoupage_UFE_et_AAC_10026_prepped_5.set('fieldImages', {'Id': '', 'AAC': '', 'Ann�e_d\'': '', 'Superf': '', 'Bloc_quin': '', 'Location Name': '', });
lyr_Decoupage_UFE_et_AAC_10053_prepped_1.set('fieldLabels', {'Superficie': 'no label', 'AAC_ALL': 'no label', 'BLOC_ALL': 'no label', 'ANNEE': 'no label', 'AAC_v02': 'no label', 'AAC': 'no label', 'Superf': 'no label', 'Location Name': 'no label', });
lyr_Decoupage_UFE_et_AAC_10053_2.set('fieldLabels', {'Superficie': 'no label', 'AAC_ALL': 'no label', 'BLOC_ALL': 'no label', 'ANNEE': 'no label', 'AAC_v02': 'no label', 'AAC': 'no label', 'Superf': 'no label', });
lyr_Decoupage_UFE_et_AAC_10051_prepped_3.set('fieldLabels', {'FID_Bloc_1': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', 'HECTARES': 'no label', 'ACRES': 'no label', 'TOPONYME': 'no label', 'AAC': 'no label', 'Année': 'no label', 'Sup': 'no label', });
lyr_Decoupage_UFE_et_AAC_10023_prepped_4.set('fieldLabels', {'AREA_1': 'no label', 'AAC': 'no label', 'BLOC': 'no label', 'HECTARE': 'no label', 'Annee': 'no label', 'AAC 1': 'no label', 'superf': 'no label', });
lyr_Decoupage_UFE_et_AAC_10026_prepped_5.set('fieldLabels', {'Id': 'no label', 'AAC': 'no label', 'Ann�e_d\'': 'no label', 'Superf': 'no label', 'Bloc_quin': 'no label', 'Location Name': 'no label', });
lyr_Decoupage_UFE_et_AAC_10026_prepped_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});