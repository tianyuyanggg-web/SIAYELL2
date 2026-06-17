const projects = [
  {
    kicker: "Residence / Chongqing",
    title: "南法折中主义住宅",
    desc: "以南法折中主义为线索，组织温润材质、复古色彩与当代居住秩序。",
    cover: "./项目展示/项目1-住宅设计-南法折中主义-重庆/项目封面页.jpg",
    images: [
      "./项目展示/项目1-住宅设计-南法折中主义-重庆/项目封面页.jpg",
      "./项目展示/项目1-住宅设计-南法折中主义-重庆/图片1.jpg",
      "./项目展示/项目1-住宅设计-南法折中主义-重庆/图片2.jpg",
      "./项目展示/项目1-住宅设计-南法折中主义-重庆/图片4.jpg",
    ],
  },
  {
    kicker: "Residence / Hefei",
    title: "复古现代住宅",
    desc: "住宅空间中的材质、色彩与日常秩序，在复古情绪与现代生活之间建立稳定的居住界面。",
    cover: "./项目展示/项目2-住宅设计-复古现代-合肥/项目封面页.png",
    images: [
      "./项目展示/项目2-住宅设计-复古现代-合肥/项目封面页.png",
      "./项目展示/项目2-住宅设计-复古现代-合肥/SIAYELL·STUDIO-2026-6-17_07.jpg",
      "./项目展示/项目2-住宅设计-复古现代-合肥/SIAYELL·STUDIO-2026-6-17_08.jpg",
      "./项目展示/项目2-住宅设计-复古现代-合肥/SIAYELL·STUDIO-2026-6-17_09.jpg",
      "./项目展示/项目2-住宅设计-复古现代-合肥/Enscape_2024-12-12-22-21-55.png",
      "./项目展示/项目2-住宅设计-复古现代-合肥/Enscape_2024-12-13-02-39-00.png",
    ],
  },
  {
    kicker: "Office / Wuhu",
    title: "侘寂办公室",
    desc: "以低饱和材质和留白构建安静的工作界面，让办公空间保留呼吸感与秩序。",
    cover: "./项目展示/项目3-办公室设计-侘寂-芜湖/项目封面页.png",
    images: [
      "./项目展示/项目3-办公室设计-侘寂-芜湖/项目封面页.png",
      "./项目展示/项目3-办公室设计-侘寂-芜湖/Enscape_2024-07-24-10-23-24.png",
      "./项目展示/项目3-办公室设计-侘寂-芜湖/Enscape_2024-07-24-10-48-50.png",
      "./项目展示/项目3-办公室设计-侘寂-芜湖/WPS拼图0.png",
      "./项目展示/项目3-办公室设计-侘寂-芜湖/WPS拼图1.png",
    ],
  },
  {
    kicker: "Homestay / Beihai",
    title: "地中海民宿",
    desc: "以分层轴测与自然光组织度假动线，让地中海语汇转化为空间中的松弛秩序。",
    cover: "./项目展示/项目4-民宿设计-地中海-北海/项目封面页.jpg",
    images: [
      "./项目展示/项目4-民宿设计-地中海-北海/项目封面页.jpg",
      "./项目展示/项目4-民宿设计-地中海-北海/Enscape_2020-12-28-03-42-44.jpg",
      "./项目展示/项目4-民宿设计-地中海-北海/大轴侧.png",
      "./项目展示/项目4-民宿设计-地中海-北海/分层轴测构建图.png",
      "./项目展示/项目4-民宿设计-地中海-北海/zong平面.jpg",
      "./项目展示/项目4-民宿设计-地中海-北海/图片13.jpg",
    ],
  },
  {
    kicker: "Retail / Wuhu",
    title: "单车买手店",
    desc: "速度感、产品陈列与城市街角的商业表达，让零售空间同时具备展示、社交与品牌记忆。",
    cover: "./项目展示/项目5-单车买手店设计-商铺-芜湖/项目封面页.png",
    images: [
      "./项目展示/项目5-单车买手店设计-商铺-芜湖/项目封面页.png",
      "./项目展示/项目5-单车买手店设计-商铺-芜湖/Enscape_2024-08-03-17-38-50.png",
      "./项目展示/项目5-单车买手店设计-商铺-芜湖/Enscape_2024-08-02-18-45-49.png",
      "./项目展示/项目5-单车买手店设计-商铺-芜湖/Enscape_2024-07-08-01-15-25.png",
    ],
  },
  {
    kicker: "Pop-up / Chongqing",
    title: "当代快闪店",
    desc: "以强烈图形、红黑跳色和临时构筑感，建立具有传播性的商业场景。",
    cover: "./项目展示/项目6-快闪店设计-当代-重庆/项目封面页.jpg",
    images: [
      "./项目展示/项目6-快闪店设计-当代-重庆/项目封面页.jpg",
      "./项目展示/项目6-快闪店设计-当代-重庆/WPS图片.jpg",
    ],
  },
  {
    kicker: "Landscape / Chongqing",
    title: "景观公园",
    desc: "以公共活动、绿化层次和场地边界形成开放体验，重塑城市公共空间的可达性。",
    cover: "./项目展示/项目7-景观公园设计-重庆/项目封面页.jpg",
    images: [
      "./项目展示/项目7-景观公园设计-重庆/项目封面页.jpg",
      "./项目展示/项目7-景观公园设计-重庆/微信图片_20260617170402_466_849.jpg",
      "./项目展示/项目7-景观公园设计-重庆/微信图片_20260617170404_468_849.jpg",
      "./项目展示/项目7-景观公园设计-重庆/微信图片_20260617170502_470_849.jpg",
    ],
  },
  {
    kicker: "Community / Chongqing",
    title: "邻里中心旧改",
    desc: "在社区尺度中重建公共界面与邻里关系，回应日常消费、停留与公共活动的复合需求。",
    cover: "./项目展示/项目8-邻里中心设计-社区旧改-重庆/项目封面页.jpg",
    images: [
      "./项目展示/项目8-邻里中心设计-社区旧改-重庆/项目封面页.jpg",
      "./项目展示/项目8-邻里中心设计-社区旧改-重庆/建筑外立面-外摆1.jpg",
      "./项目展示/项目8-邻里中心设计-社区旧改-重庆/0ab7c6e6b35e0adc0322895e4b4fc378.png",
      "./项目展示/项目8-邻里中心设计-社区旧改-重庆/2721fadad3acdc85d401bd0cf06c3d12.png",
      "./项目展示/项目8-邻里中心设计-社区旧改-重庆/c1d059f1235c21484fc99ce79c0c2fb7.png",
    ],
  },
  {
    kicker: "Cultural Tourism / Leshan",
    title: "乡村文旅空间",
    desc: "用空间叙事连接地方记忆、场地结构与体验路径，形成具有停留价值的文旅场景。",
    cover: "./项目展示/项目9-乡村文旅设计-乐山/项目封面页.jpg",
    images: [
      "./项目展示/项目9-乡村文旅设计-乐山/项目封面页.jpg",
      "./项目展示/项目9-乡村文旅设计-乐山/鸟瞰.jpg",
      "./项目展示/项目9-乡村文旅设计-乐山/SIAYELL·STUDIO-2026-6-17_13.jpg",
      "./项目展示/项目9-乡村文旅设计-乐山/SIAYELL·STUDIO-2026-6-17_14.jpg",
      "./项目展示/项目9-乡村文旅设计-乐山/SIAYELL·STUDIO-2026-6-17_16.jpg",
      "./项目展示/项目9-乡村文旅设计-乐山/SIAYELL·STUDIO-2026-6-17_17.jpg",
      "./项目展示/项目9-乡村文旅设计-乐山/SIAYELL·STUDIO-2026-6-17_18.jpg",
      "./项目展示/项目9-乡村文旅设计-乐山/Enscape_2023-09-15-14-19-17.png",
      "./项目展示/项目9-乡村文旅设计-乐山/Enscape_2023-09-15-17-16-29.png",
      "./项目展示/项目9-乡村文旅设计-乐山/Enscape_2023-09-15-17-22-55.png",
      "./项目展示/项目9-乡村文旅设计-乐山/Enscape_2023-10-29-18-17-12.png",
    ],
  },
  {
    kicker: "Process / Research",
    title: "设计过程推演",
    desc: "从灵感、草图、结构推演到空间策略，记录设计如何从线索抵达结果。",
    cover: "./项目展示/项目10-其他-设计过程推演/项目封面页.jpg",
    images: [
      "./项目展示/项目10-其他-设计过程推演/项目封面页.jpg",
      "./项目展示/项目10-其他-设计过程推演/SIAYELL·STUDIO-2026-4-1高清_04.jpg",
    ],
  },
];

const projectGrid = document.querySelector("#projectGrid");
const modal = document.querySelector(".project-modal");
const modalTitle = document.querySelector(".modal-title");
const modalKicker = document.querySelector(".modal-kicker");
const modalDesc = document.querySelector(".modal-desc");
const modalGallery = document.querySelector(".modal-gallery");
const modalClose = document.querySelector(".modal-close");

function renderProjects() {
  projectGrid.innerHTML = "";

  projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = `project-card ${index >= 6 ? "project-card--pair" : ""}`;
    card.dataset.openProject = String(index);
    card.innerHTML = `
      <img src="${project.cover}" alt="${project.title}" loading="lazy" />
      <div>
        <span>${String(index + 1).padStart(2, "0")} / ${project.kicker}</span>
        <h3>${project.title}</h3>
        <p>${project.desc}</p>
      </div>
    `;
    projectGrid.appendChild(card);
  });
}

function openProject(index) {
  const project = projects[index];
  if (!project) return;

  modalTitle.textContent = project.title;
  modalKicker.textContent = project.kicker;
  modalDesc.textContent = project.desc;
  modalGallery.innerHTML = "";

  project.images.forEach((src) => {
    const image = document.createElement("img");
    image.src = src;
    image.alt = project.title;
    image.loading = "lazy";
    modalGallery.appendChild(image);
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

renderProjects();

projectGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-project]");
  if (trigger) openProject(Number(trigger.dataset.openProject));
});

modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProject();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProject();
});

const canvas = document.querySelector(".vector-field");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let pointerX = 0.5;
let pointerY = 0.5;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawField(time = 0) {
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;

  const shift = Math.sin(time * 0.0004) * 36;
  const angle = -0.2 + (pointerX - 0.5) * 0.28;
  const spacing = Math.max(72, width / 16);

  for (let x = -width; x < width * 2; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x + shift, -40);
    ctx.lineTo(x + shift + height * Math.tan(angle), height + 40);
    ctx.stroke();
  }

  const glowX = width * pointerX;
  const glowY = height * pointerY;
  const gradient = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, Math.max(width, height) * 0.45);
  gradient.addColorStop(0, "rgba(215, 255, 54, 0.13)");
  gradient.addColorStop(0.45, "rgba(0, 217, 255, 0.05)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  requestAnimationFrame(drawField);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX / window.innerWidth;
  pointerY = event.clientY / window.innerHeight;
});

resizeCanvas();
drawField();
