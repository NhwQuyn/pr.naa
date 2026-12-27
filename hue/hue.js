"use strict";

/* ==========================================
   HUẾ — THE IMPERIAL SOUL
   Interactive map, place search, stories,
   Wikimedia Commons gallery and image viewer
========================================== */

const HUE_CENTER = [16.4637, 107.5909];

const categoryNames = {
  heritage: "Di sản",
  school: "Trường học",
  food: "Ẩm thực",
  cafe: "Cà phê",
  walking: "Dạo chơi"
};

/* Địa điểm khám phá Huế */
const places = [
  {
    id: "dai-noi",
    name: "Đại Nội Huế",
    category: "heritage",
    coords: [16.4698, 107.5785],
    address: "Đường 23 Tháng 8, phường Đông Ba, thành phố Huế, Việt Nam",
    description: "Quần thể di tích nằm trong Kinh thành Huế, từng là trung tâm quyền lực và sinh hoạt của triều Nguyễn. Nơi đây lưu giữ dấu ấn kiến trúc cung đình và lịch sử Việt Nam.",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/%C4%90%E1%BA%A1i_N%E1%BB%99i_(Hu%E1%BA%BF)",
    maps: "https://www.google.com/maps/search/?api=1&query=Đại+Nội+Huế"
  },
  {
    id: "thien-mu",
    name: "Chùa Thiên Mụ",
    category: "heritage",
    coords: [16.4538, 107.5447],
    address: "Đồi Hà Khê, phường Kim Long, thành phố Huế, Việt Nam",
    description: "Ngôi chùa cổ bên dòng sông Hương, nổi bật với tháp Phước Duyên và không gian thanh tĩnh. Đây là một trong những biểu tượng văn hóa và tâm linh nổi tiếng của Huế.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/Ch%C3%B9a_Thi%C3%AAn_M%E1%BB%A5",
    maps: "https://www.google.com/maps/search/?api=1&query=Chùa+Thiên+Mụ+Huế"
  },
  {
    id: "khai-dinh",
    name: "Lăng Khải Định",
    category: "heritage",
    coords: [16.3971, 107.5907],
    address: "Xã Thủy Bằng, thành phố Huế, Việt Nam",
    description: "Lăng Khải Định gây ấn tượng bởi sự kết hợp giữa kiến trúc truyền thống Việt Nam và những ảnh hưởng nghệ thuật phương Tây. Công trình có quy mô độc đáo và nhiều chi tiết trang trí tinh xảo.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/L%C4%83ng_Kh%E1%BA%A3i_%C4%90%E1%BB%8Bnh",
    maps: "https://www.google.com/maps/search/?api=1&query=Lăng+Khải+Định+Huế"
  },
  {
    id: "minh-mang",
    name: "Lăng Minh Mạng",
    category: "heritage",
    coords: [16.3790, 107.5685],
    address: "Xã Hương Thọ, thành phố Huế, Việt Nam",
    description: "Quần thể lăng có bố cục hài hòa giữa kiến trúc và cảnh quan thiên nhiên. Không gian hồ nước, cây xanh và các công trình tạo nên vẻ trang nghiêm, cân đối.",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/L%C4%83ng_Minh_M%E1%BA%A1ng",
    maps: "https://www.google.com/maps/search/?api=1&query=Lăng+Minh+Mạng+Huế"
  },
  {
    id: "tu-duc",
    name: "Lăng Tự Đức",
    category: "heritage",
    coords: [16.4340, 107.5650],
    address: "Phường Thủy Xuân, thành phố Huế, Việt Nam",
    description: "Lăng Tự Đức mang vẻ đẹp thơ mộng với hồ nước, rừng cây và các công trình cổ. Đây là nơi phản ánh tâm hồn nghệ sĩ và dấu ấn văn hóa của vị vua gắn với thi ca.",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/L%C4%83ng_T%E1%BB%B1_%C4%90%E1%BB%A9c",
    maps: "https://www.google.com/maps/search/?api=1&query=Lăng+Tự+Đức+Huế"
  },
  {
    id: "song-huong",
    name: "Sông Hương",
    category: "walking",
    coords: [16.4660, 107.5790],
    address: "Trung tâm thành phố Huế, Việt Nam",
    description: "Sông Hương là một phần quan trọng của cảnh quan và đời sống Huế. Dòng sông gắn với cầu Trường Tiền, những chuyến thuyền, âm nhạc và hình ảnh thơ mộng của thành phố.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/S%C3%B4ng_H%C6%B0%C6%A1ng",
    maps: "https://www.google.com/maps/search/?api=1&query=Sông+Hương+Huế"
  },
  {
    id: "truong-tien",
    name: "Cầu Trường Tiền",
    category: "walking",
    coords: [16.4690, 107.5890],
    address: "Bắc qua sông Hương, trung tâm thành phố Huế, Việt Nam",
    description: "Cây cầu nổi tiếng bắc qua sông Hương, là hình ảnh quen thuộc trong đời sống và ký ức của người dân Huế. Cầu mang nét kiến trúc đặc trưng và là điểm ngắm cảnh thành phố.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/C%E1%BA%A7u_Tr%C6%B0%E1%BB%9Dng_Ti%E1%BB%81n",
    maps: "https://www.google.com/maps/search/?api=1&query=Cầu+Trường+Tiền+Huế"
  },
  {
    id: "dong-ba",
    name: "Chợ Đông Ba",
    category: "food",
    coords: [16.4705, 107.5850],
    address: "Số 2 Trần Hưng Đạo, thành phố Huế, Việt Nam",
    description: "Chợ Đông Ba là một trong những khu chợ truyền thống nổi tiếng của Huế. Nơi đây có nhiều mặt hàng địa phương, món ăn, đặc sản và phản ánh nhịp sống thường ngày của thành phố.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/Ch%E1%BB%A3_%C4%90%C3%B4ng_Ba",
    maps: "https://www.google.com/maps/search/?api=1&query=Chợ+Đông+Ba+Huế"
  },
  {
    id: "bun-bo",
    name: "Ẩm thực Bún bò Huế",
    category: "food",
    coords: [16.4620, 107.5900],
    address: "Khu vực trung tâm thành phố Huế, Việt Nam",
    description: "Bún bò Huế nổi bật với nước dùng đậm đà, hương thơm đặc trưng và sự kết hợp của nhiều nguyên liệu. Món ăn đã trở thành một đại diện tiêu biểu cho ẩm thực Huế.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/B%C3%BAn_b%C3%B2_Hu%E1%BA%BF",
    maps: "https://www.google.com/maps/search/?api=1&query=Bún+bò+Huế"
  },
  {
    id: "cafe-hue",
    name: "Cà phê bên dòng Hương",
    category: "cafe",
    coords: [16.4650, 107.5800],
    address: "Khu vực ven sông Hương, thành phố Huế, Việt Nam",
    description: "Những quán cà phê ven sông và trong các con phố nhỏ là nơi có thể cảm nhận nhịp sống chậm, ngắm cảnh và tận hưởng không gian yên bình của Huế.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85",
    wiki: "https://vi.wikipedia.org/wiki/Hu%E1%BA%BF",
    maps: "https://www.google.com/maps/search/?api=1&query=Cafe+ven+sông+Hương+Huế"
  }
];

/* Nội dung tìm hiểu thêm */
const heritageStories = {
  "dai-noi": {
    title: "Đại Nội Huế — Trung tâm của kinh đô xưa",
    paragraphs: [
      "Đại Nội là một phần quan trọng của quần thể di tích Cố đô Huế, gắn với lịch sử triều Nguyễn.",
      "Hệ thống thành quách, cung điện, sân nghi lễ và các công trình tạo nên một không gian kiến trúc mang dấu ấn hoàng gia.",
      "Ngày nay, Đại Nội là điểm đến để tìm hiểu lịch sử, nghệ thuật kiến trúc và những giá trị di sản Việt Nam."
    ]
  },
  "thien-mu": {
    title: "Chùa Thiên Mụ — Biểu tượng bên sông Hương",
    paragraphs: [
      "Chùa Thiên Mụ nằm trên đồi Hà Khê, nhìn ra dòng sông Hương.",
      "Ngôi chùa gắn với lịch sử phát triển của Huế và là một địa điểm văn hóa, tâm linh nổi tiếng.",
      "Không gian cổ kính, cảnh quan sông nước và tháp Phước Duyên tạo nên hình ảnh đặc trưng của nơi này."
    ]
  },
  "khai-dinh": {
    title: "Lăng Khải Định — Sự giao thoa kiến trúc",
    paragraphs: [
      "Lăng Khải Định là công trình thuộc quần thể di tích Cố đô Huế.",
      "Kiến trúc có sự giao thoa giữa phong cách truyền thống và những ảnh hưởng phương Tây, tạo nên diện mạo khác biệt so với nhiều lăng vua Nguyễn.",
      "Các chi tiết trang trí bên trong thể hiện sự cầu kỳ và kỹ thuật nghệ thuật của thời kỳ xây dựng."
    ]
  },
  "minh-mang": {
    title: "Lăng Minh Mạng — Kiến trúc và cảnh quan",
    paragraphs: [
      "Lăng Minh Mạng được xây dựng trong không gian thiên nhiên rộng lớn.",
      "Các công trình được bố trí theo trục, kết hợp với hồ nước, cây xanh và địa hình tạo nên tổng thể hài hòa.",
      "Nơi đây là một ví dụ tiêu biểu về quan niệm kiến trúc và cảnh quan trong văn hóa cung đình."
    ]
  },
  "tu-duc": {
    title: "Lăng Tự Đức — Không gian thi ca",
    paragraphs: [
      "Lăng Tự Đức có cảnh quan hồ nước, cây xanh và nhiều công trình mang tính nghỉ ngơi, thưởng ngoạn.",
      "Không gian phản ánh sự gắn bó của vua Tự Đức với thi ca và nghệ thuật.",
      "Vẻ tĩnh lặng của khu lăng tạo nên nét riêng trong hệ thống di tích Huế."
    ]
  },
  "song-huong": {
    title: "Sông Hương — Dòng sông của Huế",
    paragraphs: [
      "Sông Hương chảy qua thành phố Huế và tạo nên một phần quan trọng trong cảnh quan đô thị.",
      "Dòng sông gắn với nhiều biểu tượng của thành phố như cầu Trường Tiền, thuyền rồng và các hoạt động văn hóa.",
      "Trong văn chương và âm nhạc, sông Hương thường được nhắc đến như hình ảnh gợi nhớ vẻ đẹp thơ mộng của Huế."
    ]
  },
  "truong-tien": {
    title: "Cầu Trường Tiền — Nhịp nối hai bờ",
    paragraphs: [
      "Cầu Trường Tiền là một trong những công trình quen thuộc nhất của Huế.",
      "Cây cầu bắc qua sông Hương, nối liền các khu vực đô thị và gắn bó với đời sống của người dân.",
      "Cầu cùng dòng sông tạo nên một hình ảnh đặc trưng trong cảnh quan trung tâm thành phố."
    ]
  },
  "dong-ba": {
    title: "Chợ Đông Ba — Nhịp sống địa phương",
    paragraphs: [
      "Chợ Đông Ba là một khu chợ truyền thống lớn của thành phố Huế.",
      "Chợ tập trung nhiều hàng hóa, thực phẩm, đặc sản và các sản phẩm địa phương.",
      "Đây cũng là một nơi để cảm nhận đời sống thường nhật và văn hóa mua bán của người dân."
    ]
  },
  "bun-bo": {
    title: "Bún bò Huế — Hương vị đặc trưng",
    paragraphs: [
      "Bún bò Huế là món ăn nổi tiếng của vùng đất cố đô.",
      "Món ăn có hương vị đậm đà, kết hợp nước dùng, bún, thịt và các loại gia vị đặc trưng.",
      "Ẩm thực Huế không chỉ là hương vị mà còn thể hiện sự phong phú và tinh tế của văn hóa địa phương."
    ]
  },
  "cafe-hue": {
    title: "Cà phê Huế — Một nhịp sống chậm",
    paragraphs: [
      "Cà phê là một phần quen thuộc trong đời sống đô thị Huế.",
      "Những quán nhỏ, không gian vườn và địa điểm ven sông tạo ra nhiều trải nghiệm khác nhau.",
      "Ngồi cà phê, ngắm cảnh và trò chuyện là một cách tận hưởng nhịp sống bình yên của thành phố."
    ]
  }
};

let activeCategory = "all";
let activePlaceId = null;
let map = null;
let markerLayer = null;
let markers = {};
let placeImageCache = {};
let galleryRequestId = 0;

/* DOM */
const placeListEl = document.getElementById("placeList");
const placeSearchEl = document.getElementById("placeSearch");
const placeDetailEl = document.getElementById("placeDetail");
const galleryEl = document.getElementById("wikimediaGallery");
const gallerySearchEl = document.getElementById("gallerySearch");
const gallerySearchBtn = document.getElementById("gallerySearchBtn");
const storyModal = document.getElementById("storyModal");
const imageViewer = document.getElementById("imageViewer");

/* Menu mobile */
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});

/* Khởi tạo bản đồ */
function initMap() {
  if (!window.L) {
    document.getElementById("hueMap").innerHTML =
      '<div class="loading-state">Không thể tải bản đồ. Vui lòng kiểm tra kết nối Internet.</div>';
    return;
  }

  map = L.map("hueMap").setView(HUE_CENTER, 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  markerLayer = L.layerGroup().addTo(map);

  places.forEach(place => {
    const marker = L.marker(place.coords)
      .bindPopup(`<strong>${escapeHTML(place.name)}</strong><br>${escapeHTML(categoryNames[place.category])}`)
      .addTo(markerLayer);

    marker.on("click", () => selectPlace(place.id, false));
    markers[place.id] = marker;
  });

  setTimeout(() => map.invalidateSize(), 250);
}

/* Chống chèn HTML không an toàn */
function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* Render danh sách */
function getFilteredPlaces() {
  const query = placeSearchEl.value.trim().toLowerCase();

  return places.filter(place => {
    const matchesCategory =
      activeCategory === "all" || place.category === activeCategory;

    const searchable = [
      place.name,
      place.description,
      place.address,
      categoryNames[place.category]
    ].join(" ").toLowerCase();

    return matchesCategory && searchable.includes(query);
  });
}

function renderPlaces() {
  const filtered = getFilteredPlaces();

  if (!filtered.length) {
    placeListEl.innerHTML =
      '<div class="loading-state">Không tìm thấy địa điểm phù hợp.</div>';
    return;
  }

  placeListEl.innerHTML = filtered.map(place => `
    <button class="place-item ${activePlaceId === place.id ? "active" : ""}"
      data-place-id="${escapeHTML(place.id)}">
      <img src="${escapeHTML(place.image)}" alt="${escapeHTML(place.name)}" loading="lazy">
      <span>
        <small>${escapeHTML(categoryNames[place.category])}</small>
        <strong>${escapeHTML(place.name)}</strong>
      </span>
    </button>
  `).join("");

  placeListEl.querySelectorAll("[data-place-id]").forEach(button => {
    button.addEventListener("click", () => {
      selectPlace(button.dataset.placeId, true);
    });
  });
}

/* Hiển thị thông tin địa điểm */
function selectPlace(id, moveMap = true) {
  const place = places.find(item => item.id === id);
  if (!place) return;

  activePlaceId = id;
  renderPlaces();

  if (moveMap && map) {
    map.flyTo(place.coords, 15, { duration: 1 });
    markers[id]?.openPopup();
  }

  const story = heritageStories[id];

  placeDetailEl.innerHTML = `
    <div class="detail-layout">
      <img class="detail-image"
        src="${escapeHTML(place.image)}"
        alt="${escapeHTML(place.name)}"
        loading="lazy">

      <div class="detail-copy">
        <span class="eyebrow">${escapeHTML(categoryNames[place.category])} / HUE DISCOVERY</span>
        <h3>${escapeHTML(place.name)}</h3>
        <p>${escapeHTML(place.description)}</p>

        <div class="detail-meta">
          <strong>Vị trí:</strong> ${escapeHTML(place.address)}
        </div>

        <div class="detail-actions">
          <a href="${escapeHTML(place.maps)}" target="_blank" rel="noopener">Xem bản đồ ↗</a>
          <button data-story="${escapeHTML(place.id)}">Tìm hiểu thêm +</button>
          <button data-gallery="${escapeHTML(place.name)}">Xem ảnh ↗</button>
        </div>
      </div>
    </div>
  `;

  placeDetailEl.querySelector("[data-story]")?.addEventListener("click", () => {
    openStory(place, story);
  });

  placeDetailEl.querySelector("[data-gallery]")?.addEventListener("click", () => {
    gallerySearchEl.value = place.name;
    searchWikimedia(place.name);
    document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
  });

  updateDetailImage(place);
  renderPlaceGallery(place);
}

/* Story modal */
function openStory(place, story) {
  document.getElementById("modalTitle").textContent =
    story?.title || place.name;

  const paragraphs = story?.paragraphs || [place.description];

  document.getElementById("modalBody").innerHTML = paragraphs
    .map(text => `<p>${escapeHTML(text)}</p>`)
    .join("");

  const wikiLink = document.getElementById("wikiLink");
  wikiLink.href = place.wiki || "https://vi.wikipedia.org/wiki/Hu%E1%BA%BF";

  storyModal.classList.add("open");
  storyModal.setAttribute("aria-hidden", "false");
}

/* Đóng modal */
document.querySelectorAll("[data-close-modal]").forEach(button => {
  button.addEventListener("click", closeStory);
});

function closeStory() {
  storyModal.classList.remove("open");
  storyModal.setAttribute("aria-hidden", "true");
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeStory();
    closeImageViewer();
  }
});

/* Wikimedia Commons API */
async function searchWikimedia(query, limit = 12) {
  const requestId = ++galleryRequestId;

  galleryEl.innerHTML = '<div class="loading-state">Đang tìm ảnh trên Wikimedia Commons...</div>';

  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `${query} Huế`,
    gsrnamespace: "6",
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "900",
    format: "json",
    origin: "*"
  });

  try {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (!response.ok) throw new Error("Wikimedia request failed");

    const data = await response.json();

    if (requestId !== galleryRequestId) return;

    const pages = Object.values(data.query?.pages || {});
    const images = pages.map(page => {
      const info = page.imageinfo?.[0];
      if (!info) return null;

      return {
        title: page.title.replace("File:", ""),
        image: info.thumburl || info.url,
        original: info.url,
        description: info.extmetadata?.ImageDescription?.value || "",
        artist: info.extmetadata?.Artist?.value || "Wikimedia Commons",
        license: info.extmetadata?.LicenseShortName?.value || "Kiểm tra giấy phép"
      };
    }).filter(Boolean);

    renderWikimediaImages(images);

  } catch (error) {
    if (requestId !== galleryRequestId) return;

    galleryEl.innerHTML =
      '<div class="loading-state">Không tải được ảnh. Vui lòng thử lại sau.</div>';
    console.error("Wikimedia gallery error:", error);
  }
}

function renderWikimediaImages(images) {
  if (!images.length) {
    galleryEl.innerHTML =
      '<div class="loading-state">Không tìm thấy ảnh phù hợp.</div>';
    return;
  }

  galleryEl.innerHTML = images.map((item, index) => `
    <article class="gallery-card" data-gallery-index="${index}">
      <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy">
      <p>${escapeHTML(item.title)}</p>
    </article>
  `).join("");

  galleryEl.querySelectorAll("[data-gallery-index]").forEach((card, index) => {
    card.addEventListener("click", () => {
      openImageViewer(images[index].original || images[index].image, images[index].title);

      document.getElementById("galleryCredit").textContent =
        `Ảnh: ${images[index].title} | Tác giả: ${stripHTML(images[index].artist)} | Giấy phép: ${images[index].license}. Hãy mở trang ảnh gốc để kiểm tra điều kiện sử dụng.`;
    });
  });
}

/* Xóa HTML trong metadata Wikimedia */
function stripHTML(value) {
  const element = document.createElement("div");
  element.innerHTML = value;
  return element.textContent || element.innerText || "";
}

/* Tìm ảnh */
gallerySearchBtn.addEventListener("click", () => {
  const query = gallerySearchEl.value.trim();

  if (!query) {
    gallerySearchEl.focus();
    return;
  }

  searchWikimedia(query);
});

gallerySearchEl.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    searchWikimedia(gallerySearchEl.value.trim());
  }
});

/* Mở ảnh lớn */
function openImageViewer(src, caption) {
  document.getElementById("viewerImage").src = src;
  document.getElementById("viewerCaption").textContent = caption;

  imageViewer.classList.add("open");
  imageViewer.setAttribute("aria-hidden", "false");
}

function closeImageViewer() {
  imageViewer.classList.remove("open");
  imageViewer.setAttribute("aria-hidden", "true");
}

document.getElementById("viewerClose").addEventListener("click", closeImageViewer);

imageViewer.addEventListener("click", event => {
  if (event.target === imageViewer) closeImageViewer();
});

/* Tìm ảnh riêng cho địa điểm */
async function fetchPlaceImages(place) {
  if (placeImageCache[place.id]) {
    return placeImageCache[place.id];
  }

  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `${place.name} Huế`,
    gsrnamespace: "6",
    gsrlimit: "5",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "600",
    format: "json",
    origin: "*"
  });

  try {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (!response.ok) throw new Error("Place image request failed");

    const data = await response.json();

    const images = Object.values(data.query?.pages || {})
      .map(page => page.imageinfo?.[0]?.thumburl)
      .filter(Boolean);

    placeImageCache[place.id] = images;
    return images;

  } catch (error) {
    console.warn("Could not load place images:", error);
    return [];
  }
}

async function updateDetailImage(place) {
  const images = await fetchPlaceImages(place);

  if (!images.length || activePlaceId !== place.id) return;

  const detailImage = placeDetailEl.querySelector(".detail-image");
  if (detailImage) detailImage.src = images[0];
}

async function renderPlaceGallery(place) {
  const images = await fetchPlaceImages(place);

  if (!images.length || activePlaceId !== place.id) return;

  const detailImage = placeDetailEl.querySelector(".detail-image");
  if (detailImage) {
    detailImage.style.cursor = "zoom-in";
    detailImage.addEventListener("click", () => {
      openImageViewer(detailImage.src, place.name);
    });
  }
}

/* Lọc danh mục */
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category;

    renderPlaces();
  });
});

/* Tìm địa điểm */
placeSearchEl.addEventListener("input", renderPlaces);

/* Khởi chạy */
document.addEventListener("DOMContentLoaded", () => {
  initMap();
  renderPlaces();

  if (places.length) {
    selectPlace(places[0].id, false);
  }
});