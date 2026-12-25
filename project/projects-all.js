const projectsGrid = document.getElementById("projects-grid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const tagFilter = document.getElementById("tagFilter");

// ----- CREATE DYNAMIC MODAL LIKE HOME PAGE -----
let modal = document.createElement("div");
modal.id = "screenshotModal";
modal.style.display = "none";
modal.style.position = "fixed";
modal.style.top = "0";
modal.style.left = "0";
modal.style.width = "100%";
modal.style.height = "100%";
modal.style.background = "rgba(0,0,0,0.8)";
modal.style.zIndex = "1000";
modal.style.justifyContent = "center";
modal.style.alignItems = "flex-start"; // allow scroll for long images
modal.style.overflowY = "auto";
modal.style.padding = "20px";
modal.style.boxSizing = "border-box";
modal.style.cursor = "pointer";

modal.innerHTML = `
  <div id="modalContent" style="
    position: relative; 
    max-width: 90%; 
    margin: 40px auto; 
    cursor: auto; 
    overflow: auto;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
  ">
    <span id="modalClose" style="
      position:absolute; 
      top:10px; 
      right:20px; 
      font-size:2rem; 
      color:red; 
      cursor:pointer;
      z-index: 10;
    ">&times;</span>
    <img id="modalImg" src="" style="
      width:auto; 
      max-width:100%; 
      height:auto; 
      display:block; 
      border-radius:10px; 
      box-shadow:0 6px 20px rgba(0,0,0,0.4);
    ">
  </div>
`;
document.body.appendChild(modal);

// Modal close
const modalImg = document.getElementById("modalImg");
const modalClose = document.getElementById("modalClose");
function openModal(imgSrc) {
  if (!imgSrc) return;
  modalImg.src = imgSrc;
  modal.style.display = "flex";
  modal.classList.add("show"); // add animation class
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("show"); // remove animation class
  modal.style.display = "none";
  modalImg.src = "";
  document.body.style.overflow = "";
}
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

// CSS Animations
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeInModal { from {opacity: 0;} to {opacity: 1;} }
@keyframes zoomIn { from {transform: scale(0.8); opacity: 0;} to {transform: scale(1); opacity: 1;} }
#modalContent { overflow: auto; }

/* Smooth modal animation */
#screenshotModal.show {
  animation: zoomIn 0.3s ease forwards;
}

/* Author overlay */
.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(37, 117, 252, 0.7);
  display: flex;
  flex-direction: column; /* stack actions + author */
  justify-content: space-between; /* actions top, author bottom */
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s;
  padding: 12px;
  box-sizing: border-box;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.project-actions {
  z-index: 10; /* ensure buttons above overlay */
}

.project-author-overlay {
  position: relative; /* relative inside overlay */
  background: rgba(0,0,0,0.6);
  color: #fff;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 0.85rem;
  opacity: 1; /* always visible once overlay shows */
}


/* Hidden author for SEO indexing */
  .project-author-seo {
    position: absolute;
    left: -9999px;
    top: auto;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

`;
document.head.appendChild(style);

// Skeleton loader
function showSkeletonLoader(count = 6) {
  projectsGrid.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const skeleton = document.createElement("div");
    skeleton.classList.add("project-card", "skeleton-card");
    skeleton.innerHTML = `
      <div class="skeleton-img"></div>
      <div class="skeleton-text"></div>
      <div class="skeleton-meta"></div>
    `;
    projectsGrid.appendChild(skeleton);
  }
}

const curatedProjects = [
  {
    "id": "lightweight-dag-fl-framework",
    "title": "Lightweight DAG-Based Federated Learning Framework",
    "description": "Lightweight federated learning framework using a directed acyclic graph approach.",
    "tags": [
      "Federated Learning",
      "Python",
      "AI/ML"
    ],
    "category": "AI/ML",
    "githubURL": "https://github.com/shouvikofficial/lightweight-dag-fl-framework",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/lightweight-dag-fl-framework/HEAD/docs/cover.svg"
  },
  {
    "id": "Heart-Disease-Prediction-System",
    "title": "Heart Disease Prediction System",
    "description": "Machine learning web application that predicts heart disease risk from patient health data.",
    "tags": [
      "Machine Learning",
      "Python",
      "Flask"
    ],
    "category": "AI/ML",
    "githubURL": "https://github.com/shouvikofficial/Heart-Disease-Prediction-System",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/Heart-Disease-Prediction-System/HEAD/docs/cover.svg"
  },
  {
    "id": "Your_Drive_Frontend",
    "title": "Your Drive",
    "description": "Full-stack cloud drive application for uploading, organizing and managing files.",
    "tags": [
      "React",
      "Full-Stack",
      "Web App"
    ],
    "category": "Web Development",
    "githubURL": "https://github.com/shouvikofficial/Your_Drive_Frontend",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/Your_Drive_Frontend/HEAD/docs/cover.svg"
  },
  {
    "id": "Documents-Formator",
    "title": "AI Document Generator & Formatter",
    "description": "AI-powered tool for generating and formatting documents.",
    "tags": [
      "AI",
      "Documents",
      "Web App"
    ],
    "category": "AI/ML",
    "githubURL": "https://github.com/shouvikofficial/Documents-Formator",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/Documents-Formator/HEAD/docs/cover.svg"
  },
  {
    "id": "Sugarcane-Leaf-Disease-Hybrid-Model",
    "title": "Sugarcane Leaf Disease Detection",
    "description": "Hybrid deep learning model for detecting diseases in sugarcane leaves from images.",
    "tags": [
      "Deep Learning",
      "Computer Vision",
      "Python"
    ],
    "category": "AI/ML",
    "githubURL": "https://github.com/shouvikofficial/Sugarcane-Leaf-Disease-Hybrid-Model",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/Sugarcane-Leaf-Disease-Hybrid-Model/HEAD/docs/cover.svg"
  },
  {
    "id": "Gym-Management-System",
    "title": "Fitness Center Management System",
    "description": "Gym management system for members, trainers, plans and daily operations.",
    "tags": [
      "Web App",
      "Management System",
      "Full-Stack"
    ],
    "category": "Web Development",
    "githubURL": "https://github.com/shouvikofficial/Gym-Management-System",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/Gym-Management-System/HEAD/docs/cover.svg"
  },
  {
    "id": "Blood-Bank-Management-System",
    "title": "Blood Bank Management System",
    "description": "Blood bank management system for donors, blood inventory and requests.",
    "tags": [
      "Web App",
      "Database",
      "Management System"
    ],
    "category": "Web Development",
    "githubURL": "https://github.com/shouvikofficial/Blood-Bank-Management-System",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/Blood-Bank-Management-System/HEAD/docs/cover.svg"
  },
  {
    "id": "Cloud-Guard-Website",
    "title": "Cloud Guard",
    "description": "Cloud security project website and dashboard interface.",
    "tags": [
      "Cloud",
      "Security",
      "Web App"
    ],
    "category": "Web Development",
    "githubURL": "https://github.com/shouvikofficial/Cloud-Guard-Website",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/Cloud-Guard-Website/HEAD/docs/cover.svg"
  },
  {
    "id": "FL-WITH-BLOCKCHAIN",
    "title": "Federated Learning with Blockchain",
    "description": "Federated learning combined with blockchain for secure distributed training.",
    "tags": [
      "Federated Learning",
      "Blockchain",
      "Python"
    ],
    "category": "AI/ML",
    "githubURL": "https://github.com/shouvikofficial/FL-WITH-BLOCKCHAIN",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/FL-WITH-BLOCKCHAIN/HEAD/docs/cover.svg"
  },
  {
    "id": "fire_service_research",
    "title": "Fire Service Research",
    "description": "Research project on fire service data and classification.",
    "tags": [
      "Research",
      "Machine Learning",
      "Python"
    ],
    "category": "AI/ML",
    "githubURL": "https://github.com/shouvikofficial/fire_service_research",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/fire_service_research/HEAD/docs/cover.svg"
  },
  {
    "id": "DIU-Campus-",
    "title": "DIU Campus",
    "description": "Campus-focused web application for Daffodil International University students.",
    "tags": [
      "Web App",
      "Campus",
      "Full-Stack"
    ],
    "category": "Web Development",
    "githubURL": "https://github.com/shouvikofficial/DIU-Campus-",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/DIU-Campus-/HEAD/docs/cover.svg"
  },
  {
    "id": "MangoGardenEstate",
    "title": "Mango Garden Estate",
    "description": "Web application for a mango garden estate business.",
    "tags": [
      "Web App",
      "Business",
      "Full-Stack"
    ],
    "category": "Web Development",
    "githubURL": "https://github.com/shouvikofficial/MangoGardenEstate",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/MangoGardenEstate/HEAD/docs/cover.svg"
  },
  {
    "id": "Hotel-Management-System",
    "title": "Hotel Management System",
    "description": "Hotel management system for rooms, bookings and guests.",
    "tags": [
      "Web App",
      "Database",
      "Management System"
    ],
    "category": "Web Development",
    "githubURL": "https://github.com/shouvikofficial/Hotel-Management-System",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/Hotel-Management-System/HEAD/docs/cover.svg"
  },
  {
    "id": "NotifierBot",
    "title": "NotifierBot",
    "description": "Telegram notification bot for automated alerts and updates.",
    "tags": [
      "Python",
      "Telegram Bot",
      "Automation"
    ],
    "category": "Automation",
    "githubURL": "https://github.com/shouvikofficial/NotifierBot",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/NotifierBot/HEAD/docs/cover.svg"
  },
  {
    "id": "mini-compiler",
    "title": "Mini Compiler",
    "description": "A mini compiler project demonstrating lexical analysis and parsing.",
    "tags": [
      "Compiler",
      "Python",
      "Programming Language"
    ],
    "category": "Software",
    "githubURL": "https://github.com/shouvikofficial/mini-compiler",
    "imageURL": "https://raw.githubusercontent.com/shouvikofficial/mini-compiler/HEAD/docs/cover.svg"
  }
];

let allProjects = [];

// Load projects
async function loadProjects() {
  showSkeletonLoader();
  try {
    const snapshot = await db.collection("projects").orderBy("createdAt", "desc").get();
    const firebaseProjects = snapshot.empty ? [] : snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const curatedRepos = new Set(curatedProjects.map(p => p.id.toLowerCase()));
    const curatedTitles = new Set(curatedProjects.map(p => p.title.toLowerCase()));
    const extraProjects = firebaseProjects.filter(p => {
      const url = (p.githubURL || "").toLowerCase();
      const isCurated = [...curatedRepos].some(repo => url.includes("/" + repo)) || url.includes("web-engineering-project");
      return !isCurated && !curatedTitles.has((p.title || "").toLowerCase());
    });
    allProjects = [...curatedProjects, ...extraProjects];
    populateFilters();
    renderProjects(allProjects);
  } catch (err) {
    console.error("Error loading projects:", err);
    allProjects = curatedProjects;
    populateFilters();
    renderProjects(allProjects);
  }
}

// Populate filters
function populateFilters() {
  if (!categoryFilter || !tagFilter) return;
  const categories = [...new Set(allProjects.map(p => p.category))];
  categoryFilter.innerHTML = '<option value="">All Categories</option>';
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });

  const tags = [...new Set(allProjects.flatMap(p => p.tags || []))];
  tagFilter.innerHTML = '<option value="">All Tags</option>';
  tags.forEach(tag => {
    const option = document.createElement("option");
    option.value = tag;
    option.textContent = tag;
    tagFilter.appendChild(option);
  });
}

// Render projects
function renderProjects(projects) {
  projectsGrid.innerHTML = '';
  if (projects.length === 0) {
    projectsGrid.innerHTML = "<p style='text-align:center;'>No projects found.</p>";
    return;
  }
  projects.forEach(data => {
    const card = document.createElement("div");
    card.classList.add("project-card");
    card.innerHTML = `
      <div class="project-img-wrapper">
        <img src="${data.imageURL}" alt="${data.title}" class="project-img" loading="lazy">
        <div class="project-overlay">
          <div class="project-actions">
            <a href="${data.githubURL}" target="_blank" class="btn-small">
              <i class="fa-solid fa-code"></i> Details
            </a>
            <button type="button" class="btn-small live-demo-btn" data-screenshot="${data.imageURL}">
              <i class="fa-solid fa-play"></i> Live Demo
            </button>
          </div>
          <div class="project-author-overlay">Created by <strong>Shouvik Dhali</strong></div>
        </div>
      </div>
      <div class="project-name">${data.title}</div>
      <div class="project-meta">
        ${Array.isArray(data.tags) ? data.tags.map(tag => `<span>${tag}</span>`).join('') : ''}
      </div>
      <!-- ADD THIS LINE BELOW FOR SEO -->
      <span class="project-author-seo">Created by Shouvik Dhali</span>
    `;
    projectsGrid.appendChild(card);

    // JSON-LD for SEO
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "name": data.title,
      "creator": { "@type": "Person", "name": "Shouvik Dhali" },
      "description": data.description || "A project by Shouvik Dhali.",
      "url": window.location.origin + "/projects?id=" + data.id,
      "image": data.imageURL || "",
      "keywords": Array.isArray(data.tags) ? data.tags.join(", ") : ""
    });
    document.head.appendChild(script);
  });

  // Live demo
  projectsGrid.querySelectorAll(".live-demo-btn").forEach(button => {
    button.addEventListener("click", e => {
      e.preventDefault();
      const imgSrc = e.currentTarget.getAttribute("data-screenshot");
      openModal(imgSrc);
    });
  });
}

// Filter projects by search/category/tag
function filterProjects() {
  const searchTerm = searchInput?.value.toLowerCase() || "";
  const selectedCategory = categoryFilter?.value || "";
  const selectedTag = tagFilter?.value || "";

  const filtered = allProjects.filter(p => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm) ||
      (p.description || '').toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    const matchesTag = selectedTag ? (p.tags || []).includes(selectedTag) : true;
    return matchesSearch && matchesCategory && matchesTag;
  });

  renderProjects(filtered);
}

// Event listeners
searchInput?.addEventListener('input', filterProjects);
categoryFilter?.addEventListener('change', filterProjects);
tagFilter?.addEventListener('change', filterProjects);

// Initial load
loadProjects();
