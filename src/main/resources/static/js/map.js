// Map Logic using Leaflet
let bhoorakshaMap;
let drawnItems;
let landPolygons = {}; // store drawn layers by ID

// Demo Data removed, using global window.appState
document.addEventListener('DOMContentLoaded', () => {
    // Only init map if we are on dashboard
    if(document.getElementById('map')) {
        initMap();
        
        // If demo mode, populate data
        if(sessionStorage.getItem('isDemo') === 'true') {
            loadDemoData();
        }
    }
});

function initMap() {
    // Initialize map centered at a tribal region (e.g., Bhadrachalam area)
    bhoorakshaMap = L.map('map').setView([17.66, 81.01], 14);

    // Layers
    const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    });
    
    // Google Hybrid Layer (Satellite + Labels for accurate marking)
    const googleHybrid = L.tileLayer('https://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}', {
        maxZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: 'Map data &copy; Google'
    });

    // Add base maps control
    const baseMaps = {
        "Satellite + Labels": googleHybrid,
        "Street View": streetLayer
    };

    googleHybrid.addTo(bhoorakshaMap);
    L.control.layers(baseMaps).addTo(bhoorakshaMap);

    // Add Drawing tools
    drawnItems = new L.FeatureGroup();
    bhoorakshaMap.addLayer(drawnItems);

    const drawControl = new L.Control.Draw({
        edit: {
            featureGroup: drawnItems
        },
        draw: {
            polygon: {
                shapeOptions: {
                    color: '#2E7D32',
                    fillColor: '#2E7D32',
                    fillOpacity: 0.5
                }
            },
            polyline: false,
            rectangle: false,
            circle: false,
            circlemarker: false,
            marker: true
        }
    });
    bhoorakshaMap.addControl(drawControl);
    
    // Connect custom "Mark New Land" button to Leaflet.Draw
    const addLandBtn = document.getElementById('addLandBtn');
    let currentDrawHandler = null;

    if(addLandBtn) {
        addLandBtn.addEventListener('click', () => {
            // Programmatically trigger the polygon drawing tool
            currentDrawHandler = new L.Draw.Polygon(bhoorakshaMap, drawControl.options.draw.polygon);
            currentDrawHandler.enable();
            
            // UI feedback with Undo/Cancel
            addLandBtn.innerHTML = `
                <div style="display:flex; flex-direction:column; gap:5px;">
                    <span style="font-size:12px;"><i class="fas fa-mouse-pointer"></i> Drawing Mode...</span>
                    <div style="display:flex; gap:5px;">
                        <button id="drawUndoBtn" class="btn" style="padding:4px 8px; font-size:11px; background:#555; width:auto;">Undo</button>
                        <button id="drawCancelBtn" class="btn" style="padding:4px 8px; font-size:11px; background:#D32F2F; width:auto;">Cancel</button>
                    </div>
                </div>
            `;
            addLandBtn.classList.add('btn-demo');

            // Undo Last Point
            document.getElementById('drawUndoBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                if(currentDrawHandler) currentDrawHandler.deleteLastVertex();
            });

            // Cancel Drawing
            document.getElementById('drawCancelBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                if(currentDrawHandler) currentDrawHandler.disable();
                resetAddLandBtn();
            });
        });
    }

    function resetAddLandBtn() {
        if(addLandBtn) {
            addLandBtn.innerHTML = window.t ? window.t('mark_new_land') : '+ Mark New Land';
            addLandBtn.classList.remove('btn-demo');
        }
    }

    // Handle Draw Created
    bhoorakshaMap.on(L.Draw.Event.CREATED, function (e) {
        const type = e.layerType;
        const layer = e.layer;

        if (type === 'polygon') {
            const latlngs = layer.getLatLngs()[0];
            const area = L.GeometryUtil.geodesicArea(latlngs);
            const acres = (area / 4046.86).toFixed(2); // sq meters to acres
            
            // Open Naming Modal instead of immediate save
            window.tempMarkedLayer = layer;
            window.tempMarkedAcres = acres;
            
            document.getElementById('newLandTitle').value = '';
            document.getElementById('newLandDesc').value = '';
            document.getElementById('namingModal').classList.remove('hidden');
            
            // Focus on input
            setTimeout(() => document.getElementById('newLandTitle').focus(), 100);
        }

        drawnItems.addLayer(layer);
        resetAddLandBtn();
    });

    // Handle Draw Edited (Move points)
    bhoorakshaMap.on(L.Draw.Event.EDITED, function (e) {
        const layers = e.layers;
        layers.eachLayer(async (layer) => {
            const landId = layer.landId;
            if(!landId) return;

            const latlngs = layer.getLatLngs()[0];
            const area = L.GeometryUtil.geodesicArea(latlngs);
            const acres = (area / 4046.86).toFixed(2);

            // Update local state
            const land = window.appState.lands.find(l => l.id == landId);
            if(land) {
                land.area = acres + " Acres";
                land.coords = latlngs.map(ll => [ll.lat, ll.lng]);
                window.saveState();
                
                // Update popup
                layer.setPopupContent(`<b>${land.title}</b><br>Owner: ${land.user}<br>Area: ${land.area}<br>Status: ${land.status}`);
            }

            // Backend Sync
            const userId = sessionStorage.getItem('userId');
            if(sessionStorage.getItem('isDemo') !== 'true' && userId) {
                try {
                    await fetch(`/api/lands/save?userId=${userId}`, {
                        method: 'POST',
                        headers: {'Content-Type': 'application/json'},
                        body: JSON.stringify({
                            id: landId,
                            title: land.title,
                            area: land.area,
                            geojsonCoordinates: JSON.stringify(layer.toGeoJSON()),
                            description: land.description
                        })
                    });
                } catch(err) { console.warn("Edit sync failed"); }
            }
        });
    });

    // Handle Draw Deleted
    bhoorakshaMap.on(L.Draw.Event.DELETED, function (e) {
        const layers = e.layers;
        layers.eachLayer(async (layer) => {
            const landId = layer.landId;
            if(!landId) return;

            // Remove from state
            window.appState.lands = window.appState.lands.filter(l => l.id != landId);
            window.saveState();
            
            // Refresh tables if needed
            if(typeof window.updateDashboardStats === 'function') window.updateDashboardStats();
            if(typeof window.renderAdminTable === 'function') window.renderAdminTable();
        });
    });

    // Map Overlays Logic
    const mapSearch = document.getElementById('mapSearchInput');
    if(mapSearch) {
        mapSearch.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase();
            drawnItems.eachLayer(layer => {
                if(layer instanceof L.Polygon) {
                    const popupContent = layer.getPopup()?.getContent() || "";
                    if(popupContent.toLowerCase().includes(val)) {
                        layer.setStyle({opacity: 1, fillOpacity: 0.4});
                    } else {
                        layer.setStyle({opacity: 0.1, fillOpacity: 0.05});
                    }
                }
            });
        });
    }

    const locateBtn = document.getElementById('mapLocateBtn');
    if(locateBtn) {
        locateBtn.addEventListener('click', () => {
            bhoorakshaMap.locate({setView: true, maxZoom: 16});
        });
        bhoorakshaMap.on('locationfound', (e) => {
            L.circle(e.latlng, e.accuracy / 2).addTo(bhoorakshaMap);
            L.marker(e.latlng).addTo(bhoorakshaMap).bindPopup("You are here").openPopup();
        });
    }

    // Handle Naming Save
    document.getElementById('saveNamingBtn').addEventListener('click', async () => {
        const title = document.getElementById('newLandTitle').value.trim() || "My Land Plot";
        const desc = document.getElementById('newLandDesc').value.trim() || "Tribal Forest Rights Claim";
        const acres = window.tempMarkedAcres;
        const layer = window.tempMarkedLayer;
        
        if(!layer) return;

        layer.bindPopup(`<b>${title}</b><br>Owner: ${sessionStorage.getItem('userName') || 'You'}<br>Area: ${acres} Acres`).openPopup();
        
        // Backend Integration
        const userId = sessionStorage.getItem('userId');
        if(sessionStorage.getItem('isDemo') !== 'true' && userId) {
            try {
                await fetch(`/api/lands/save?userId=${userId}`, {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({
                        title: title,
                        area: acres + " Acres",
                        geojsonCoordinates: JSON.stringify(layer.toGeoJSON()),
                        description: desc
                    })
                });
            } catch(err) {
                console.warn("Backend not running. Simulation mode active.");
            }
        }
        
        // Add to list and close modal
        addNewLandToList(acres, layer, title, desc);
        closeNamingModal();
        
        // Reset button state
        const addLandBtn = document.getElementById('addLandBtn');
        if(addLandBtn) {
            addLandBtn.innerHTML = window.t ? window.t('mark_new_land') : '+ Mark New Land';
            addLandBtn.classList.remove('btn-demo');
        }
    });

    // Save globally to fix sizing issues on tab switch
    window.bhoorakshaMap = bhoorakshaMap;
}

function closeNamingModal() {
    document.getElementById('namingModal').classList.add('hidden');
    window.tempMarkedLayer = null;
}

function loadDemoData() {
    const listContainer = document.getElementById('landListContainer');
    if(!listContainer) return;
    listContainer.innerHTML = '';
    
    // Only show user's lands unless admin
    const currentUser = sessionStorage.getItem('userName') || "Demo User";
    const role = sessionStorage.getItem('role');
    
    let landsToShow = window.appState.lands;
    if(role !== 'ADMIN') {
        landsToShow = window.appState.lands.filter(l => l.user === currentUser || l.user === "Ramu Tribal" || l.user === "Sita Tribal");
    }

    landsToShow.forEach(land => {
        // Draw on map if coords exist
        let polygon = null;
        if(land.coords && land.coords.length > 0) {
            polygon = L.polygon(land.coords, {
                color: land.status === 'APPROVED' ? '#388E3C' : (land.status === 'REJECTED' ? '#D32F2F' : '#F57C00'),
                fillColor: land.status === 'APPROVED' ? '#388E3C' : (land.status === 'REJECTED' ? '#D32F2F' : '#F57C00'),
                fillOpacity: 0.4
            }).addTo(drawnItems);
            polygon.bindPopup(`<b>${land.title}</b><br>Owner: ${land.user || 'Unknown'}<br>Area: ${land.area}<br>Status: ${land.status}`);
            landPolygons[land.id] = polygon;
        }

        // Add to Sidebar List
        const div = document.createElement('div');
        div.className = 'land-item';
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h4>${land.title}</h4>
                <span class="badge ${land.status}">${land.status.toUpperCase()}</span>
            </div>
            <p style="font-size:13px; color:#666; margin-top:5px;"><i class="fas fa-expand-arrows-alt"></i> ${land.area}</p>
        `;
        
        div.addEventListener('click', () => {
            document.querySelectorAll('.land-item').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            
            if(polygon) {
                bhoorakshaMap.fitBounds(polygon.getBounds());
                polygon.openPopup();
            }
        });

        listContainer.appendChild(div);
    });
}

function addNewLandToList(acres, layer, title, desc) {
    const listContainer = document.getElementById('landListContainer');
    const id = Date.now();
    layer.landId = id; // Tag the layer!
    landPolygons[id] = layer;
    
    const user = sessionStorage.getItem('userName') || "Demo User";
    const coords = layer.getLatLngs()[0].map(ll => [ll.lat, ll.lng]);
    
    const newLand = {
        id: id,
        user: user,
        title: title || `Newly Marked Area`,
        area: `${acres} Acres`,
        status: "PENDING",
        coords: coords,
        geojsonCoordinates: JSON.stringify(layer.toGeoJSON()),
        description: desc || ""
    };
    
    // Sync globally!
    window.appState.lands.push(newLand);
    window.saveState();
    
    if(typeof window.updateDashboardStats === 'function') window.updateDashboardStats();
    if(typeof window.renderAdminTable === 'function') window.renderAdminTable();

    const div = document.createElement('div');
    div.className = 'land-item anim-fade-up';
    div.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
            <h4>Newly Marked Land</h4>
            <span class="badge pending" style="background:#FFA000;">PENDING</span>
        </div>
        <p style="font-size:13px; color:#666; margin-top:5px;"><i class="fas fa-expand-arrows-alt"></i> ${acres} Acres</p>
    `;
    
    div.addEventListener('click', () => {
        document.querySelectorAll('.land-item').forEach(el => el.classList.remove('active'));
        div.classList.add('active');
        bhoorakshaMap.fitBounds(layer.getBounds());
        layer.openPopup();
    });

    listContainer.prepend(div);
}
