const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("searchInput");
const imageCount = document.getElementById("imageCount");
const emptyState = document.getElementById("emptyState");
const sortSelect = document.getElementById("sortSelect");

const filterBtns = document.querySelectorAll(".filter-btn");
const viewBtns = document.querySelectorAll(".view-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");

let currentFilter = "all";
let currentView = "grid";
let currentIndex = 0;
let currentList = [];

/* IMÁGENES CORRECTAS (UNSPLASH – ESTABLES) */
const images = [
    // NATURALEZA
    { title: "Bosque Verde", category: "naturaleza", src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
    { title: "Montañas Nevadas", category: "naturaleza", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
    { title: "Lago Natural", category: "naturaleza", src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { title: "Cascada", category: "naturaleza", src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e" },

    // CIUDAD
    { title: "Ciudad Moderna", category: "ciudad", src: "https://images.unsplash.com/photo-1494526585095-c41746248156" },
    { title: "Arquitectura Urbana", category: "ciudad", src: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade" },
    { title: "Ciudad Nocturna", category: "ciudad", src: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63" },
    { title: "Calles Urbanas", category: "ciudad", src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e" },

    // TECNOLOGÍA
    { title: "Código en Pantalla", category: "tecnologia", src: "https://images.unsplash.com/photo-1518770660439-4636190af475" },
    { title: "Inteligencia Artificial", category: "tecnologia", src: "https://images.unsplash.com/photo-1677442136019-21780ecad995" },
    { title: "Hardware", category: "tecnologia", src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c" },
    { title: "Robótica Industrial", category: "tecnologia", src: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc" },

    // PERSONAS
    { title: "Retrato", category: "personas", src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
    { title: "Trabajo en Equipo", category: "personas", src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d" },
    { title: "Persona Sonriendo", category: "personas", src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" },
    { title: "Creatividad", category: "personas", src: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7" }
];

/* RENDER */
function renderGallery() {
    gallery.innerHTML = "";

    let filtered = images.filter(img => {
        const byCategory = currentFilter === "all" || img.category === currentFilter;
        const bySearch = img.title.toLowerCase().includes(searchInput.value.toLowerCase());
        return byCategory && bySearch;
    });

    filtered.sort((a, b) =>
        sortSelect.value === "az"
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title)
    );

    emptyState.style.display = filtered.length ? "none" : "block";

    filtered.forEach((img, index) => {
        const card = document.createElement("div");
        card.className = `card ${currentView}`;
        card.innerHTML = `
            <img src="${img.src}" alt="${img.title}">
            <div class="card-info">
                <h4>${img.title}</h4>
                <p>${img.category}</p>
            </div>
        `;
        card.onclick = () => openLightbox(filtered, index);
        gallery.appendChild(card);
    });

    gallery.className = `gallery ${currentView}`;
    imageCount.textContent = filtered.length;
    currentList = filtered;
}

/* LIGHTBOX */
function openLightbox(list, index) {
    currentIndex = index;
    updateLightbox();
    lightbox.style.display = "flex";
}

function updateLightbox() {
    lightboxImg.src = currentList[currentIndex].src;
    lightboxTitle.textContent = currentList[currentIndex].title;
    lightboxCategory.textContent = currentList[currentIndex].category;
}

document.querySelector(".close").onclick = () => lightbox.style.display = "none";
document.querySelector(".prev").onclick = () => navigate(-1);
document.querySelector(".next").onclick = () => navigate(1);

function navigate(dir) {
    currentIndex = (currentIndex + dir + currentList.length) % currentList.length;
    updateLightbox();
}

/* EVENTS */
searchInput.oninput = renderGallery;
sortSelect.onchange = renderGallery;

filterBtns.forEach(btn => {
    btn.onclick = () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderGallery();
    };
});

viewBtns.forEach(btn => {
    btn.onclick = () => {
        document.querySelector(".view-btn.active").classList.remove("active");
        btn.classList.add("active");
        currentView = btn.dataset.view;
        renderGallery();
    };
});

renderGallery();
