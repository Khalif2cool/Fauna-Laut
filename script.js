// DATA ILMIAH 6 BIOTA LAUT ENDEMIK & DILINDUNGI INDONESIA
const speciesData = [
    {
        id: 1,
        name: "Ikan Capungan Banggai",
        scientific: "Pterapogon kauderni",
        authority: "Koumans, 1933",
        category: "Ikan",
        classTax: "Actinopterygii",
        order: "Kurtiformes",
        family: "Apogonidae",
        iucnCode: "EN",
        iucnLabel: "Endangered (Terancam Punah)",
        maxLength: "8 cm",
        depthRange: "0,5 – 4,5 m",
        habitat: "Kepulauan Banggai, Sulawesi Tengah",
        coordinates: "01°38' LS, 123°31' BT",
        pinX: 59.5,
        pinY: 46.5,
        microhabitat: "Laguna terumbu karang dangkal, padang lamun, dan bersimbiosis di sela duri bulu babi (Diadema setosum).",
        localImage: "images/capungan-banggai.jpg",
        description:
            "Ikan karang berukuran mungil dengan tubuh keperakan yang dihiasi tiga pita hitam vertikal mencolok serta sirip punggung dan ekor bercabang panjang dengan bintik putih terang.",
        uniqueFact:
            "Paternal Mouthbrooder: ikan jantan mengerami 40–50 butir telur di dalam rongga mulutnya selama ±20 hari tanpa makan agar terlindung dari predator.",
        conservationNote:
            "Dilindungi Terbatas (Kepmen KP No. 49/2018) dan tercantum dalam Apendiks II CITES."
    },
    {
        id: 2,
        name: "Ikan Raja Laut Sulawesi",
        scientific: "Latimeria menadoensis",
        authority: "Pouyaud et al., 1999",
        category: "Ikan",
        classTax: "Sarcopterygii",
        order: "Coelacanthiformes",
        family: "Latimeriidae",
        iucnCode: "VU",
        iucnLabel: "Vulnerable (Rentan)",
        maxLength: "140 cm",
        depthRange: "100 – 250 m",
        habitat: "Perairan Manado Tua, Sulawesi Utara",
        coordinates: "01°37' LU, 124°41' BT",
        pinX: 61.2,
        pinY: 30.0,
        microhabitat: "Gua batuan vulkanik dan celah tebing curam laut dalam bersuhu dingin (15–18 °C).",
        localImage: "images/raja-laut-coelacanth.jpg",
        description:
            "Ikan purba bersirip lobus (Coelacanth Indonesia) yang pertama kali ditemukan di Pulau Manado Tua pada tahun 1997. Tubuhnya berwarna kecokelatan dengan bercak putih keemasan.",
        uniqueFact:
            "Dijuluki 'Fosil Hidup' karena mempertahankan struktur anatomi purba berusia ±400 juta tahun dan memiliki sendi intrakranial di tengkoraknya.",
        conservationNote:
            "Dilindungi Penuh (Permen LHK No. P.106/2018) dan masuk dalam Apendiks I CITES."
    },
    {
        id: 3,
        name: "Ikan Keling / Flasher Togean",
        scientific: "Paracheilinus togeanensis",
        authority: "Kuiter & Allen, 1999",
        category: "Ikan",
        classTax: "Actinopterygii",
        order: "Labriformes",
        family: "Labridae",
        iucnCode: "LC",
        iucnLabel: "Least Concern (Endemik Lokal)",
        maxLength: "7,5 cm",
        depthRange: "15 – 40 m",
        habitat: "Kepulauan Togean, Teluk Tomini",
        coordinates: "00°25' LS, 121°52' BT",
        pinX: 56.5,
        pinY: 39.5,
        microhabitat: "Lereng terumbu karang luar (outer reef slopes) dengan dasar pecahan koral.",
        localImage: "images/keling-togean.jpg",
        description:
            "Spesies ikan karang keluarga Labridae yang hanya ditemukan di Teluk Tomini. Memiliki ciri khas filamen panjang pada sirip punggung dan garis biru elektrik.",
        uniqueFact:
            "Pejantan melakukan ritual 'flashing' saat senja—memancarkan warna neon terang sembari mengembangkan sirip punggungnya dalam hitungan detik.",
        conservationNote:
            "Habitat alaminya dilindungi di dalam kawasan Taman Nasional Kepulauan Togean."
    },
    {
        id: 4,
        name: "Hiu Berjalan Halmahera",
        scientific: "Hemiscyllium halmahera",
        authority: "Allen, Erdmann & Dudgeon, 2013",
        category: "Hiu",
        classTax: "Chondrichthyes",
        order: "Orectolobiformes",
        family: "Hemiscylliidae",
        iucnCode: "LC",
        iucnLabel: "Least Concern (Dilindungi Penuh)",
        maxLength: "68 cm",
        depthRange: "0 – 10 m",
        habitat: "Perairan Halmahera, Maluku Utara",
        coordinates: "00°48' LU, 127°52' BT",
        pinX: 68.0,
        pinY: 36.0,
        microhabitat: "Dasar terumbu karang dangkal dan celah koral berpasir pada malam hari.",
        localImage: "images/hiu-halmahera.jpg",
        description:
            "Spesies hiu berjalan endemik Maluku Utara yang dideskripsikan pada tahun 2013. Memiliki tubuh silindris ramping dengan pola bintik poligonal menyerupai macan tutul.",
        uniqueFact:
            "Bergerak dengan cara 'berjalan' di dasar laut menggunakan sirip dada dan sirip perutnya yang berotot, serta memiliki sepasang bercak gelap di bawah kepala.",
        conservationNote:
            "Dilindungi Penuh di seluruh perairan Indonesia berdasarkan Kepmen KP No. 1 Tahun 2021."
    },
    {
        id: 5,
        name: "Penyu Hijau",
        scientific: "Chelonia mydas",
        authority: "Linnaeus, 1758",
        category: "Penyu",
        classTax: "Reptilia",
        order: "Testudines",
        family: "Cheloniidae",
        iucnCode: "EN",
        iucnLabel: "Endangered (Terancam Punah)",
        maxLength: "120 cm",
        depthRange: "0 – 40 m",
        habitat: "Kepulauan Derawan, Kalimantan Timur",
        coordinates: "02°17' LU, 118°14' BT",
        pinX: 47.2,
        pinY: 27.5,
        microhabitat: "Padang lamun (seagrass beds), laguna terumbu karang dangkal, dan pantai berpasir tenang untuk bertelur.",
        localImage: "images/penyu-hijau.jpg",
        description:
            "Penyu laut herbivora berukuran besar dengan karapas berbentuk hati berwarna cokelat kehijauan hingga zaitun. Nama 'penyu hijau' merujuk pada warna jaringan lemak kehijauan di bawah cangkangnya.",
        uniqueFact:
            "Memiliki kemampuan navigasi medan magnet bumi (natal homing) untuk kembali bertelur di pantai tempat ia menetas puluhan tahun sebelumnya.",
        conservationNote:
            "Dilindungi Penuh berdasarkan PP No. 7 Tahun 1999, Permen LHK No. P.106/2018, serta tercantum dalam Apendiks I CITES."
    },
    {
        id: 6,
        name: "Penyu Sisik",
        scientific: "Eretmochelys imbricata",
        authority: "Linnaeus, 1766",
        category: "Penyu",
        classTax: "Reptilia",
        order: "Testudines",
        family: "Cheloniidae",
        iucnCode: "CR",
        iucnLabel: "Critically Endangered (Kritis)",
        maxLength: "90 cm",
        depthRange: "0 – 20 m",
        habitat: "Kepulauan Karimunjawa, Jawa Tengah",
        coordinates: "05°52' LS, 110°26' BT",
        pinX: 35.5,
        pinY: 67.1,
        microhabitat: "Terumbu karang sehat, celah karang berlubang, dan pantai pasir bervegetasi rapat sebagai lokasi peneluran.",
        localImage: "images/penyu-sisik.jpg",
        description:
            "Penyu karang berukuran sedang dengan paruh sempit melengkung menyerupai paruh elang serta sisik-sisik karapas yang tersusun tumpang tindih (imbrikata) bermotif keemasan dan cokelat tua.",
        uniqueFact:
            "Berperan krusial menjaga keseimbangan ekosistem terumbu karang karena memangsa spons laut beracun yang dapat mendominasi koloni koral.",
        conservationNote:
            "Dilindungi Penuh berdasarkan PP No. 7 Tahun 1999, Permen LHK No. P.106/2018, serta Apendiks I CITES (dilarang keras diperdagangkan)."
    }
];

// 1. KATALOG BIOTA (HALAMAN BIOTA LAUT)
const cardContainer = document.getElementById("cardContainer");
const noResult = document.getElementById("noResult");
let activeCategory = "Semua";

function renderCards(data) {
    if (!cardContainer || !noResult) return;

    cardContainer.innerHTML = "";
    noResult.style.display = data.length === 0 ? "block" : "none";

    data.forEach(function(item) {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="card-media">
                <div class="card-top-badges">
                    <span class="badge-cat">${item.category}</span>
                    <span class="badge-iucn iucn-${item.iucnCode}" title="${item.iucnLabel}">
                        IUCN: ${item.iucnCode}
                    </span>
                </div>
                <img src="${item.localImage}" alt="${item.name}">
            </div>

            <div class="card-body">
                <span class="card-family">Famili ${item.family}</span>
                <h3 class="card-title">${item.name}</h3>
                <p class="card-sci">${item.scientific}</p>

                <div class="spec-pills">
                    <div class="spec-pill"><span>Ukuran:</span><strong>${item.maxLength}</strong></div>
                    <div class="spec-pill"><span>Kedalaman:</span><strong>${item.depthRange}</strong></div>
                </div>

                <div class="card-location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>${item.habitat}</span>
                </div>

                <div class="card-actions">
                    <button class="btn-card-primary" onclick="openModal(${item.id})">
                        Detail Ilmiah
                    </button>
                    <a class="btn-card-map" href="peta.html?species=${item.id}" title="Lihat lokasi di halaman peta">
                        Peta →
                    </a>
                </div>
            </div>
        `;
        cardContainer.appendChild(card);
    });
}

function filterSpecies() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput) return;

    const keyword = searchInput.value.toLowerCase();
    const filtered = speciesData.filter(function(item) {
        const matchText =
            item.name.toLowerCase().includes(keyword) ||
            item.scientific.toLowerCase().includes(keyword) ||
            item.habitat.toLowerCase().includes(keyword) ||
            item.family.toLowerCase().includes(keyword);
        const matchCat = activeCategory === "Semua" || item.category === activeCategory;
        return matchText && matchCat;
    });
    renderCards(filtered);
}

function setCategory(category, btn) {
    activeCategory = category;
    document.querySelectorAll(".filter-btn").forEach(function(b) {
        b.classList.remove("active");
    });
    btn.classList.add("active");
    filterSpecies();
}

// 2. PETA PERSEBARAN INTERAKTIF (HALAMAN PETA)
const mapPinStage = document.getElementById("mapPinStage");
const locationTabsContainer = document.getElementById("locationTabsContainer");
const mapDetailBox = document.getElementById("mapDetailBox");

function initMap() {
    if (!mapPinStage || !locationTabsContainer || !mapDetailBox) return;

    speciesData.forEach(function(item, index) {
        const pin = document.createElement("button");
        pin.className = `radar-pin cat-${item.category}`;
        pin.id = `pin-${item.id}`;
        pin.style.left = `${item.pinX}%`;
        pin.style.top = `${item.pinY}%`;
        pin.textContent = index + 1;
        pin.title = `${item.name} — ${item.habitat}`;
        pin.onclick = function() {
            selectMapSpot(item.id);
        };
        mapPinStage.appendChild(pin);

        const tab = document.createElement("div");
        tab.className = "loc-tab";
        tab.id = `tab-${item.id}`;
        tab.onclick = function() {
            selectMapSpot(item.id);
        };
        tab.innerHTML = `
            <span class="loc-num">${index + 1}</span>
            <div>
                <h4>${item.habitat}</h4>
                <p>${item.name}</p>
            </div>
        `;
        locationTabsContainer.appendChild(tab);
    });

    const params = new URLSearchParams(window.location.search);
    const requestedId = parseInt(params.get("species"), 10);
    const validSpecies = speciesData.some(function(d) { return d.id === requestedId; });
    selectMapSpot(validSpecies ? requestedId : 1);
}

function selectMapSpot(id) {
    const item = speciesData.find(function(d) { return d.id === id; });
    if (!item || !mapDetailBox) return;

    document.querySelectorAll(".radar-pin").forEach(function(p) { p.classList.remove("active"); });
    document.querySelectorAll(".loc-tab").forEach(function(t) { t.classList.remove("active"); });

    const activePin = document.getElementById(`pin-${id}`);
    const activeTab = document.getElementById(`tab-${id}`);
    if (activePin) activePin.classList.add("active");
    if (activeTab) activeTab.classList.add("active");

    mapDetailBox.innerHTML = `
        <img src="${item.localImage}" alt="${item.name}">
        <span class="coord-pill">KOORDINAT: ${item.coordinates}</span>
        <h3 style="color: var(--white); font-size: 19px; margin-bottom: 2px;">${item.name}</h3>
        <p style="font-style: italic; color: var(--blue-bright); font-size: 13px; margin-bottom: 12px;">
            ${item.scientific}
        </p>
        <p style="font-size: 13px; color: var(--text-light); margin-bottom: 6px;">
            <strong>Wilayah Endemik:</strong> ${item.habitat}
        </p>
        <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 16px;">
            <strong>Mikrohabitat:</strong> ${item.microhabitat}
        </p>
        <button class="btn-card-primary" style="margin-top: auto; width: 100%;" onclick="openModal(${item.id})">
            Buka Data Ilmiah Lengkap →
        </button>
    `;
}

// 3. MODAL DETAIL ILMIAH
function openModal(id) {
    const item = speciesData.find(function(d) { return d.id === id; });
    const modal = document.getElementById("detailModal");
    const modalBody = document.getElementById("modalBody");
    if (!item || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <img class="modal-img" src="${item.localImage}" alt="${item.name}">
        <div class="modal-body-content">
            <span class="section-tag">${item.category} Endemik</span>
            <h2 style="color: var(--white); font-size: 24px;">${item.name}</h2>
            <p style="font-style: italic; color: var(--blue-bright);">
                ${item.scientific} (${item.authority})
            </p>

            <div class="tax-grid">
                <div><span>Kelas</span><strong>${item.classTax}</strong></div>
                <div><span>Ordo</span><strong>${item.order}</strong></div>
                <div><span>Famili</span><strong>${item.family}</strong></div>
                <div><span>Ukuran Maks.</span><strong>${item.maxLength}</strong></div>
                <div><span>Kedalaman</span><strong>${item.depthRange}</strong></div>
                <div><span>Status IUCN</span><strong>${item.iucnLabel}</strong></div>
            </div>

            <p class="modal-label">Distribusi & Karakteristik Habitat</p>
            <p style="font-size: 14px; color: var(--text-light);">
                <strong>Lokasi:</strong> ${item.habitat} (${item.coordinates})<br>
                <strong>Ekosistem:</strong> ${item.microhabitat}
            </p>

            <p class="modal-label">Morfologi & Identifikasi</p>
            <p style="font-size: 14px; color: var(--text-light);">${item.description}</p>

            <p class="modal-label">Keunikan Biologis</p>
            <div class="fact-callout">${item.uniqueFact}</div>

            <p class="modal-label">Status Hukum & Konservasi</p>
            <p style="font-size: 14px; color: var(--text-light);">${item.conservationNote}</p>
        </div>
    `;
    modal.style.display = "flex";
}

function closeModal() {
    const modal = document.getElementById("detailModal");
    if (modal) modal.style.display = "none";
}

window.onclick = function(e) {
    const modal = document.getElementById("detailModal");
    if (modal && e.target === modal) closeModal();
};

window.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closeModal();
});

// INISIALISASI SESUAI ELEMEN YANG ADA DI HALAMAN AKTIF
if (cardContainer) {
    renderCards(speciesData);
}

if (mapPinStage) {
    initMap();
}
