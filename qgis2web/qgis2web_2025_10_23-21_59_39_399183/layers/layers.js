var wms_layers = [];

var lyr_FondoMosaicoOrtoimagen_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.ign.es/wms-inspire/pnoa-ma",
                              attributions: ' ',
                              params: {
                                "LAYERS": "OI.OrthoimageCoverage",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Fondo/Mosaico/Ortoimagen',
                            popuplayertitle: 'Fondo/Mosaico/Ortoimagen',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_FondoMosaicoOrtoimagen_0, 0]);
var format_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1 = new ol.format.GeoJSON();
var features_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1 = format_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1.readFeatures(json_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1.addFeatures(features_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1);
var lyr_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1, 
                style: style_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1,
                popuplayertitle: 'SANEAMIENTO AMIANTO — censo_amianto__amianto_conquista',
                interactive: true,
                title: '<img src="styles/legend/SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1.png" /> SANEAMIENTO AMIANTO — censo_amianto__amianto_conquista'
            });
var format_PARCELASAFECTADASparcelas__AFECTADAS_2 = new ol.format.GeoJSON();
var features_PARCELASAFECTADASparcelas__AFECTADAS_2 = format_PARCELASAFECTADASparcelas__AFECTADAS_2.readFeatures(json_PARCELASAFECTADASparcelas__AFECTADAS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PARCELASAFECTADASparcelas__AFECTADAS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PARCELASAFECTADASparcelas__AFECTADAS_2.addFeatures(features_PARCELASAFECTADASparcelas__AFECTADAS_2);
var lyr_PARCELASAFECTADASparcelas__AFECTADAS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PARCELASAFECTADASparcelas__AFECTADAS_2, 
                style: style_PARCELASAFECTADASparcelas__AFECTADAS_2,
                popuplayertitle: 'PARCELAS AFECTADAS — parcelas__AFECTADAS',
                interactive: true,
                title: '<img src="styles/legend/PARCELASAFECTADASparcelas__AFECTADAS_2.png" /> PARCELAS AFECTADAS — parcelas__AFECTADAS'
            });
var format_NAVES_AMIANTOnaves__aessdgcbu14020building_3 = new ol.format.GeoJSON();
var features_NAVES_AMIANTOnaves__aessdgcbu14020building_3 = format_NAVES_AMIANTOnaves__aessdgcbu14020building_3.readFeatures(json_NAVES_AMIANTOnaves__aessdgcbu14020building_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NAVES_AMIANTOnaves__aessdgcbu14020building_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NAVES_AMIANTOnaves__aessdgcbu14020building_3.addFeatures(features_NAVES_AMIANTOnaves__aessdgcbu14020building_3);
var lyr_NAVES_AMIANTOnaves__aessdgcbu14020building_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NAVES_AMIANTOnaves__aessdgcbu14020building_3, 
                style: style_NAVES_AMIANTOnaves__aessdgcbu14020building_3,
                popuplayertitle: 'NAVES_AMIANTO — naves__aessdgcbu14020building',
                interactive: true,
                title: '<img src="styles/legend/NAVES_AMIANTOnaves__aessdgcbu14020building_3.png" /> NAVES_AMIANTO — naves__aessdgcbu14020building'
            });
var format_AESSDGCAD14020_4 = new ol.format.GeoJSON();
var features_AESSDGCAD14020_4 = format_AESSDGCAD14020_4.readFeatures(json_AESSDGCAD14020_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AESSDGCAD14020_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AESSDGCAD14020_4.addFeatures(features_AESSDGCAD14020_4);
var lyr_AESSDGCAD14020_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AESSDGCAD14020_4, 
                style: style_AESSDGCAD14020_4,
                popuplayertitle: 'A.ES.SDGC.AD.14020',
                interactive: true,
                title: '<img src="styles/legend/AESSDGCAD14020_4.png" /> A.ES.SDGC.AD.14020'
            });
var format_SANEAMIENTO_NAVES_5 = new ol.format.GeoJSON();
var features_SANEAMIENTO_NAVES_5 = format_SANEAMIENTO_NAVES_5.readFeatures(json_SANEAMIENTO_NAVES_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SANEAMIENTO_NAVES_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SANEAMIENTO_NAVES_5.addFeatures(features_SANEAMIENTO_NAVES_5);
var lyr_SANEAMIENTO_NAVES_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SANEAMIENTO_NAVES_5, 
                style: style_SANEAMIENTO_NAVES_5,
                popuplayertitle: 'SANEAMIENTO_NAVES',
                interactive: true,
                title: '<img src="styles/legend/SANEAMIENTO_NAVES_5.png" /> SANEAMIENTO_NAVES'
            });
var group_14020CONQUISTA = new ol.layer.Group({
                                layers: [lyr_PARCELASAFECTADASparcelas__AFECTADAS_2,lyr_NAVES_AMIANTOnaves__aessdgcbu14020building_3,lyr_AESSDGCAD14020_4,lyr_SANEAMIENTO_NAVES_5,],
                                fold: 'open',
                                title: '14020 - CONQUISTA'});

lyr_FondoMosaicoOrtoimagen_0.setVisible(true);lyr_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1.setVisible(true);lyr_PARCELASAFECTADASparcelas__AFECTADAS_2.setVisible(true);lyr_NAVES_AMIANTOnaves__aessdgcbu14020building_3.setVisible(true);lyr_AESSDGCAD14020_4.setVisible(true);lyr_SANEAMIENTO_NAVES_5.setVisible(true);
var layersList = [lyr_FondoMosaicoOrtoimagen_0,lyr_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1,group_14020CONQUISTA];
lyr_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'lowerCorner': 'lowerCorner', 'upperCorner': 'upperCorner', 'beginLifespanVersion': 'beginLifespanVersion', 'conditionOfConstruction': 'conditionOfConstruction', 'beginning': 'beginning', 'end': 'end', 'endLifespanVersion': 'endLifespanVersion', 'informationSystem': 'informationSystem', 'reference': 'reference', 'localId': 'localId', 'namespace': 'namespace', 'horizontalGeometryEstimatedAccuracy': 'horizontalGeometryEstimatedAccuracy', 'horizontalGeometryEstimatedAccuracy_uom': 'horizontalGeometryEstimatedAccuracy_uom', 'horizontalGeometryReference': 'horizontalGeometryReference', 'referenceGeometry': 'referenceGeometry', 'currentUse': 'currentUse', 'numberOfBuildingUnits': 'numberOfBuildingUnits', 'numberOfDwellings': 'numberOfDwellings', 'numberOfFloorsAboveGround': 'numberOfFloorsAboveGround', 'documentLink': 'documentLink', 'format': 'format', 'sourceStatus': 'sourceStatus', 'officialAreaReference': 'officialAreaReference', 'value': 'value', 'value_uom': 'value_uom', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'X_inicio': 'X_inicio', 'Y_inicial': 'Y_inicial', 'X_final': 'X_final', 'Y_final': 'Y_final', 'longitud_m': 'longitud_m', 'path': 'path', });
lyr_PARCELASAFECTADASparcelas__AFECTADAS_2.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'areaValue': 'areaValue', 'areaValue_uom': 'areaValue_uom', 'beginLifespanVersion': 'beginLifespanVersion', 'endLifespanVersion': 'endLifespanVersion', 'localId': 'localId', 'namespace': 'namespace', 'label': 'label', 'nationalCadastralReference': 'nationalCadastralReference', 'pos': 'pos', });
lyr_NAVES_AMIANTOnaves__aessdgcbu14020building_3.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'lowerCorner': 'lowerCorner', 'upperCorner': 'upperCorner', 'beginLifespanVersion': 'beginLifespanVersion', 'conditionOfConstruction': 'conditionOfConstruction', 'beginning': 'beginning', 'end': 'end', 'endLifespanVersion': 'endLifespanVersion', 'informationSystem': 'informationSystem', 'reference': 'reference', 'localId': 'localId', 'namespace': 'namespace', 'horizontalGeometryEstimatedAccuracy': 'horizontalGeometryEstimatedAccuracy', 'horizontalGeometryEstimatedAccuracy_uom': 'horizontalGeometryEstimatedAccuracy_uom', 'horizontalGeometryReference': 'horizontalGeometryReference', 'referenceGeometry': 'referenceGeometry', 'currentUse': 'currentUse', 'numberOfBuildingUnits': 'numberOfBuildingUnits', 'numberOfDwellings': 'numberOfDwellings', 'numberOfFloorsAboveGround': 'numberOfFloorsAboveGround', 'documentLink': 'documentLink', 'format': 'format', 'sourceStatus': 'sourceStatus', 'officialAreaReference': 'officialAreaReference', 'value': 'value', 'value_uom': 'value_uom', });
lyr_AESSDGCAD14020_4.set('fieldAliases', {'gml_id': 'gml_id', 'localId': 'localId', 'namespace': 'namespace', 'specification': 'specification', 'method': 'method', 'default': 'default', 'designator': 'designator', 'type': 'type', 'level': 'level', 'validFrom': 'validFrom', 'beginLifespanVersion': 'beginLifespanVersion', });
lyr_SANEAMIENTO_NAVES_5.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'lowerCorner': 'lowerCorner', 'upperCorner': 'upperCorner', 'beginLifespanVersion': 'beginLifespanVersion', 'conditionOfConstruction': 'conditionOfConstruction', 'beginning': 'beginning', 'end': 'end', 'endLifespanVersion': 'endLifespanVersion', 'informationSystem': 'informationSystem', 'reference': 'reference', 'localId': 'localId', 'namespace': 'namespace', 'horizontalGeometryEstimatedAccuracy': 'horizontalGeometryEstimatedAccuracy', 'horizontalGeometryEstimatedAccuracy_uom': 'horizontalGeometryEstimatedAccuracy_uom', 'horizontalGeometryReference': 'horizontalGeometryReference', 'referenceGeometry': 'referenceGeometry', 'currentUse': 'currentUse', 'numberOfBuildingUnits': 'numberOfBuildingUnits', 'numberOfDwellings': 'numberOfDwellings', 'numberOfFloorsAboveGround': 'numberOfFloorsAboveGround', 'documentLink': 'documentLink', 'format': 'format', 'sourceStatus': 'sourceStatus', 'officialAreaReference': 'officialAreaReference', 'value': 'value', 'value_uom': 'value_uom', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'X_inicio': 'X_inicio', 'Y_inicial': 'Y_inicial', 'X_final': 'X_final', 'Y_final': 'Y_final', 'longitud_m': 'longitud_m', 'path': 'path', });
lyr_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1.set('fieldImages', {'fid': 'TextEdit', 'gml_id': 'TextEdit', 'lowerCorner': 'TextEdit', 'upperCorner': 'TextEdit', 'beginLifespanVersion': 'TextEdit', 'conditionOfConstruction': 'TextEdit', 'beginning': 'TextEdit', 'end': 'TextEdit', 'endLifespanVersion': 'TextEdit', 'informationSystem': 'TextEdit', 'reference': 'TextEdit', 'localId': 'TextEdit', 'namespace': 'TextEdit', 'horizontalGeometryEstimatedAccuracy': 'TextEdit', 'horizontalGeometryEstimatedAccuracy_uom': 'TextEdit', 'horizontalGeometryReference': 'TextEdit', 'referenceGeometry': 'CheckBox', 'currentUse': 'TextEdit', 'numberOfBuildingUnits': 'Range', 'numberOfDwellings': 'Range', 'numberOfFloorsAboveGround': 'TextEdit', 'documentLink': 'TextEdit', 'format': 'TextEdit', 'sourceStatus': 'TextEdit', 'officialAreaReference': 'TextEdit', 'value': 'Range', 'value_uom': 'TextEdit', 'Layer': 'TextEdit', 'PaperSpace': 'CheckBox', 'SubClasses': 'TextEdit', 'Linetype': 'TextEdit', 'EntityHandle': 'TextEdit', 'Text': 'TextEdit', 'X_inicio': 'Range', 'Y_inicial': 'Range', 'X_final': 'Range', 'Y_final': 'Range', 'longitud_m': 'TextEdit', 'path': 'TextEdit', });
lyr_PARCELASAFECTADASparcelas__AFECTADAS_2.set('fieldImages', {'fid': 'TextEdit', 'gml_id': 'TextEdit', 'areaValue': 'Range', 'areaValue_uom': 'TextEdit', 'beginLifespanVersion': 'TextEdit', 'endLifespanVersion': 'TextEdit', 'localId': 'TextEdit', 'namespace': 'TextEdit', 'label': 'TextEdit', 'nationalCadastralReference': 'TextEdit', 'pos': 'TextEdit', });
lyr_NAVES_AMIANTOnaves__aessdgcbu14020building_3.set('fieldImages', {'fid': '', 'gml_id': '', 'lowerCorner': '', 'upperCorner': '', 'beginLifespanVersion': '', 'conditionOfConstruction': '', 'beginning': '', 'end': '', 'endLifespanVersion': '', 'informationSystem': '', 'reference': '', 'localId': '', 'namespace': '', 'horizontalGeometryEstimatedAccuracy': '', 'horizontalGeometryEstimatedAccuracy_uom': '', 'horizontalGeometryReference': '', 'referenceGeometry': '', 'currentUse': '', 'numberOfBuildingUnits': '', 'numberOfDwellings': '', 'numberOfFloorsAboveGround': '', 'documentLink': '', 'format': '', 'sourceStatus': '', 'officialAreaReference': '', 'value': '', 'value_uom': '', });
lyr_AESSDGCAD14020_4.set('fieldImages', {'gml_id': '', 'localId': '', 'namespace': '', 'specification': '', 'method': '', 'default': '', 'designator': '', 'type': '', 'level': '', 'validFrom': '', 'beginLifespanVersion': '', });
lyr_SANEAMIENTO_NAVES_5.set('fieldImages', {'fid': '', 'gml_id': '', 'lowerCorner': '', 'upperCorner': '', 'beginLifespanVersion': '', 'conditionOfConstruction': '', 'beginning': '', 'end': '', 'endLifespanVersion': '', 'informationSystem': '', 'reference': '', 'localId': '', 'namespace': '', 'horizontalGeometryEstimatedAccuracy': '', 'horizontalGeometryEstimatedAccuracy_uom': '', 'horizontalGeometryReference': '', 'referenceGeometry': '', 'currentUse': '', 'numberOfBuildingUnits': '', 'numberOfDwellings': '', 'numberOfFloorsAboveGround': '', 'documentLink': '', 'format': '', 'sourceStatus': '', 'officialAreaReference': '', 'value': '', 'value_uom': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'X_inicio': '', 'Y_inicial': '', 'X_final': '', 'Y_final': '', 'longitud_m': '', 'path': '', });
lyr_SANEAMIENTOAMIANTOcenso_amianto__amianto_conquista_1.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'lowerCorner': 'no label', 'upperCorner': 'no label', 'beginLifespanVersion': 'no label', 'conditionOfConstruction': 'no label', 'beginning': 'no label', 'end': 'no label', 'endLifespanVersion': 'no label', 'informationSystem': 'no label', 'reference': 'no label', 'localId': 'no label', 'namespace': 'no label', 'horizontalGeometryEstimatedAccuracy': 'no label', 'horizontalGeometryEstimatedAccuracy_uom': 'no label', 'horizontalGeometryReference': 'no label', 'referenceGeometry': 'no label', 'currentUse': 'no label', 'numberOfBuildingUnits': 'no label', 'numberOfDwellings': 'no label', 'numberOfFloorsAboveGround': 'no label', 'documentLink': 'no label', 'format': 'no label', 'sourceStatus': 'no label', 'officialAreaReference': 'no label', 'value': 'no label', 'value_uom': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'X_inicio': 'no label', 'Y_inicial': 'no label', 'X_final': 'no label', 'Y_final': 'no label', 'longitud_m': 'no label', 'path': 'no label', });
lyr_PARCELASAFECTADASparcelas__AFECTADAS_2.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'areaValue': 'no label', 'areaValue_uom': 'no label', 'beginLifespanVersion': 'no label', 'endLifespanVersion': 'no label', 'localId': 'no label', 'namespace': 'no label', 'label': 'no label', 'nationalCadastralReference': 'no label', 'pos': 'no label', });
lyr_NAVES_AMIANTOnaves__aessdgcbu14020building_3.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'lowerCorner': 'no label', 'upperCorner': 'no label', 'beginLifespanVersion': 'no label', 'conditionOfConstruction': 'no label', 'beginning': 'no label', 'end': 'no label', 'endLifespanVersion': 'no label', 'informationSystem': 'no label', 'reference': 'no label', 'localId': 'no label', 'namespace': 'no label', 'horizontalGeometryEstimatedAccuracy': 'no label', 'horizontalGeometryEstimatedAccuracy_uom': 'no label', 'horizontalGeometryReference': 'no label', 'referenceGeometry': 'no label', 'currentUse': 'no label', 'numberOfBuildingUnits': 'no label', 'numberOfDwellings': 'no label', 'numberOfFloorsAboveGround': 'no label', 'documentLink': 'no label', 'format': 'no label', 'sourceStatus': 'no label', 'officialAreaReference': 'no label', 'value': 'no label', 'value_uom': 'no label', });
lyr_AESSDGCAD14020_4.set('fieldLabels', {'gml_id': 'no label', 'localId': 'no label', 'namespace': 'no label', 'specification': 'no label', 'method': 'no label', 'default': 'no label', 'designator': 'no label', 'type': 'no label', 'level': 'no label', 'validFrom': 'no label', 'beginLifespanVersion': 'no label', });
lyr_SANEAMIENTO_NAVES_5.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'lowerCorner': 'no label', 'upperCorner': 'no label', 'beginLifespanVersion': 'no label', 'conditionOfConstruction': 'no label', 'beginning': 'no label', 'end': 'no label', 'endLifespanVersion': 'no label', 'informationSystem': 'no label', 'reference': 'no label', 'localId': 'no label', 'namespace': 'no label', 'horizontalGeometryEstimatedAccuracy': 'no label', 'horizontalGeometryEstimatedAccuracy_uom': 'no label', 'horizontalGeometryReference': 'no label', 'referenceGeometry': 'no label', 'currentUse': 'no label', 'numberOfBuildingUnits': 'no label', 'numberOfDwellings': 'no label', 'numberOfFloorsAboveGround': 'no label', 'documentLink': 'no label', 'format': 'no label', 'sourceStatus': 'no label', 'officialAreaReference': 'no label', 'value': 'no label', 'value_uom': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'X_inicio': 'no label', 'Y_inicial': 'no label', 'X_final': 'no label', 'Y_final': 'no label', 'longitud_m': 'no label', 'path': 'no label', });
lyr_SANEAMIENTO_NAVES_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});