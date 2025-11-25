var wms_layers = [];


        var lyr_PetaDasar_0 = new ol.layer.Tile({
            'title': 'Peta Dasar',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_AdministrasiKecamatan_1 = new ol.format.GeoJSON();
var features_AdministrasiKecamatan_1 = format_AdministrasiKecamatan_1.readFeatures(json_AdministrasiKecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AdministrasiKecamatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AdministrasiKecamatan_1.addFeatures(features_AdministrasiKecamatan_1);
var lyr_AdministrasiKecamatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AdministrasiKecamatan_1, 
                style: style_AdministrasiKecamatan_1,
                popuplayertitle: 'Administrasi Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/AdministrasiKecamatan_1.png" /> Administrasi Kecamatan'
            });
var format_Rawa_2 = new ol.format.GeoJSON();
var features_Rawa_2 = format_Rawa_2.readFeatures(json_Rawa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rawa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rawa_2.addFeatures(features_Rawa_2);
var lyr_Rawa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rawa_2, 
                style: style_Rawa_2,
                popuplayertitle: 'Rawa',
                interactive: true,
                title: '<img src="styles/legend/Rawa_2.png" /> Rawa'
            });
var format_Pendidikan_3 = new ol.format.GeoJSON();
var features_Pendidikan_3 = format_Pendidikan_3.readFeatures(json_Pendidikan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pendidikan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pendidikan_3.addFeatures(features_Pendidikan_3);
var lyr_Pendidikan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pendidikan_3, 
                style: style_Pendidikan_3,
                popuplayertitle: 'Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/Pendidikan_3.png" /> Pendidikan'
            });
var format_LayananKesehatan_4 = new ol.format.GeoJSON();
var features_LayananKesehatan_4 = format_LayananKesehatan_4.readFeatures(json_LayananKesehatan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LayananKesehatan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LayananKesehatan_4.addFeatures(features_LayananKesehatan_4);
var lyr_LayananKesehatan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LayananKesehatan_4, 
                style: style_LayananKesehatan_4,
                popuplayertitle: 'Layanan Kesehatan',
                interactive: true,
                title: '<img src="styles/legend/LayananKesehatan_4.png" /> Layanan Kesehatan'
            });

lyr_PetaDasar_0.setVisible(true);lyr_AdministrasiKecamatan_1.setVisible(true);lyr_Rawa_2.setVisible(true);lyr_Pendidikan_3.setVisible(true);lyr_LayananKesehatan_4.setVisible(true);
var layersList = [lyr_PetaDasar_0,lyr_AdministrasiKecamatan_1,lyr_Rawa_2,lyr_Pendidikan_3,lyr_LayananKesehatan_4];
lyr_AdministrasiKecamatan_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Rawa_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'KODLCO': 'KODLCO', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'TPRAWA': 'TPRAWA', 'TPGNGN': 'TPGNGN', 'TPAIR': 'TPAIR', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Pendidikan_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'LUAS': 'LUAS', 'KATPDK': 'KATPDK', 'JLPDDK': 'JLPDDK', 'FGGPDK': 'FGGPDK', 'REMARK': 'REMARK', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'JJGPDF': 'JJGPDF', 'JNSPDL': 'JNSPDL', });
lyr_LayananKesehatan_4.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'LCODE': 'LCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'METADATA': 'METADATA', 'LKALMT': 'LKALMT', 'TPLYST': 'TPLYST', });
lyr_AdministrasiKecamatan_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Rawa_2.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'KODLCO': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'TPRAWA': 'Range', 'TPGNGN': 'Range', 'TPAIR': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Pendidikan_3.set('fieldImages', {'NAMOBJ': 'TextEdit', 'LUAS': 'TextEdit', 'KATPDK': 'Range', 'JLPDDK': 'Range', 'FGGPDK': 'Range', 'REMARK': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'JJGPDF': 'Range', 'JNSPDL': 'Range', });
lyr_LayananKesehatan_4.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'LCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'METADATA': 'TextEdit', 'LKALMT': 'TextEdit', 'TPLYST': 'Range', });
lyr_AdministrasiKecamatan_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Rawa_2.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'KODLCO': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'TPRAWA': 'no label', 'TPGNGN': 'no label', 'TPAIR': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Pendidikan_3.set('fieldLabels', {'NAMOBJ': 'no label', 'LUAS': 'no label', 'KATPDK': 'no label', 'JLPDDK': 'no label', 'FGGPDK': 'no label', 'REMARK': 'no label', 'FCODE': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'JJGPDF': 'no label', 'JNSPDL': 'no label', });
lyr_LayananKesehatan_4.set('fieldLabels', {'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'LCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'LKALMT': 'inline label - visible with data', 'TPLYST': 'inline label - visible with data', });
lyr_LayananKesehatan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});