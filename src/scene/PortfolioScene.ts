import * as THREE from "three";
import { CERTIFICATIONS, PROFILE, PROJECTS, type ProjectCategory, type ProjectItem } from "../data/portfolio";
import {
  createBrushedMetalTexture,
  createCertificateTexture,
  createProjectPlateTexture,
  createStudioEnvironment,
} from "./textures";

export type StudioTheme = "nocturne" | "gallery";

interface PlateHandle {
  project: ProjectItem;
  group: THREE.Group;
  frameMat: THREE.MeshStandardMaterial;
  faceMat: THREE.MeshStandardMaterial;
  hitMesh: THREE.Mesh;
  baseScale: number;
  visibleInFilter: boolean;
  currentOpacity: number;
  currentHover: number;
  targetAngle: number;
  targetRadius: number;
  targetY: number;
}

export interface PortfolioSceneCallbacks {
  onSelectProject: (project: ProjectItem) => void;
  onHoverProject: (project: ProjectItem | null, x: number, y: number) => void;
  onActiveIndexChange: (project: ProjectItem, index: number, total: number) => void;
  onReady: () => void;
}

export class PortfolioScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private callbacks: PortfolioSceneCallbacks;

  private theme: StudioTheme = "nocturne";
  private envMap: THREE.Texture | null = null;
  private brushedTex: THREE.CanvasTexture;

  private clock = new THREE.Clock();
  private rafId = 0;
  private destroyed = false;
  private reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll & pointer interpolation
  private targetScroll = 0;
  private smoothScroll = 0;
  private pointerNDC = new THREE.Vector2(0, 0);
  private smoothPointer = new THREE.Vector2(0, 0);
  private screenPointer = { x: 0, y: 0 };

  // Lights & theme-reactive materials
  private keyLight!: THREE.DirectionalLight;
  private rimLight!: THREE.DirectionalLight;
  private fillLight!: THREE.HemisphereLight;
  private accentPoint!: THREE.PointLight;
  private fog!: THREE.FogExp2;
  private titaniumMat!: THREE.MeshStandardMaterial;
  private brassMat!: THREE.MeshStandardMaterial;
  private obsidianMat!: THREE.MeshStandardMaterial;
  private glassMat!: THREE.MeshPhysicalMaterial;
  private dustMat!: THREE.PointsMaterial;

  // Chapter assemblies
  private heroGroup = new THREE.Group();
  private armillaryOuter!: THREE.Mesh;
  private armillaryMid!: THREE.Mesh;
  private armillaryInner!: THREE.Mesh;
  private armillaryCore!: THREE.Mesh;
  private portraitGroup = new THREE.Group();

  private skillsGroup = new THREE.Group();
  private skillPillars: THREE.Group[] = [];

  private galleryGroup = new THREE.Group();
  private plateHandles: PlateHandle[] = [];
  private activeFilter: "All" | ProjectCategory = "All";
  private carouselAngle = 0;
  private targetCarouselAngle = 0;
  private activeSlot = 0;
  private isDraggingCarousel = false;
  private dragStartX = 0;
  private dragStartAngle = 0;
  private dragMoved = false;

  private certsGroup = new THREE.Group();
  private certSlabs: THREE.Group[] = [];

  private contactGroup = new THREE.Group();
  private horizonArc!: THREE.Mesh;
  private horizonRing!: THREE.Mesh;

  private raycaster = new THREE.Raycaster();
  private hoveredPlate: PlateHandle | null = null;
  private lastReportedActiveId = "";
  private lastReportedTotal = 0;
  private pavilionMuted = false;

  // Camera keyframes across normalized scroll [0..1]
  // Generously separated vertically so neighboring chapters never peek into view
  private readonly cameraPosKeys = [
    new THREE.Vector3(0.15, 0.25, 11.4),   // 0.00 Atrium (Hero)
    new THREE.Vector3(-3.8, -10.8, 8.8),   // 0.25 Foundations (About & Skills)
    new THREE.Vector3(0, -14.8, 10.6),     // 0.50 Pavilion (14 Projects 3D Carousel)
    new THREE.Vector3(1.9, -23.1, 8.9),    // 0.75 Credentials (Certifications)
    new THREE.Vector3(0, -30.5, 11.0),     // 1.00 Connect (Observatory)
  ];

  private readonly cameraTargetKeys = [
    new THREE.Vector3(0.45, 0.05, 0),
    new THREE.Vector3(-1.1, -11.4, -4.8),
    new THREE.Vector3(0, -15.35, -3.2),
    new THREE.Vector3(0, -23.4, -2.8),
    new THREE.Vector3(0, -30.6, -1.2),
  ];

  private tmpPos = new THREE.Vector3();
  private tmpLook = new THREE.Vector3();
  private tmpCurvePos: THREE.CatmullRomCurve3;
  private tmpCurveLook: THREE.CatmullRomCurve3;

  constructor(container: HTMLElement, callbacks: PortfolioSceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2("#0b0e13", 0.036);
    this.scene.fog = this.fog;
    this.scene.background = new THREE.Color("#0b0e13");

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    this.camera.position.copy(this.cameraPosKeys[0]);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);

    this.tmpCurvePos = new THREE.CatmullRomCurve3(this.cameraPosKeys, false, "catmullrom", 0.45);
    this.tmpCurveLook = new THREE.CatmullRomCurve3(this.cameraTargetKeys, false, "catmullrom", 0.45);

    this.brushedTex = createBrushedMetalTexture();

    this.setupLighting();
    this.setupMaterials();
    this.buildAtrium();
    this.buildFoundations();
    this.buildPavilion();
    this.buildCredentials();
    this.buildObservatory();
    this.buildAtmosphere();

    this.applyTheme("nocturne");
    this.updateCameraForAspect(w, h);
    this.bindEvents();
    this.loadTextures();

    this.animate();
  }

  private setupLighting() {
    this.fillLight = new THREE.HemisphereLight("#dbe9f4", "#1b1d24", 0.9);
    this.scene.add(this.fillLight);

    this.keyLight = new THREE.DirectionalLight("#fff1d8", 2.4);
    this.keyLight.position.set(8, 12, 10);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight("#6ea8c9", 1.8);
    this.rimLight.position.set(-10, 4, -8);
    this.scene.add(this.rimLight);

    this.accentPoint = new THREE.PointLight("#c9a96e", 14, 28, 1.5);
    this.accentPoint.position.set(2, -7, 4);
    this.scene.add(this.accentPoint);
  }

  private setupMaterials() {
    this.titaniumMat = new THREE.MeshStandardMaterial({
      color: "#8e96a3",
      metalness: 0.88,
      roughness: 0.28,
      roughnessMap: this.brushedTex,
      bumpMap: this.brushedTex,
      bumpScale: 0.015,
    });

    this.brassMat = new THREE.MeshStandardMaterial({
      color: "#c9a96e",
      metalness: 0.92,
      roughness: 0.24,
      roughnessMap: this.brushedTex,
      bumpMap: this.brushedTex,
      bumpScale: 0.012,
    });

    this.obsidianMat = new THREE.MeshStandardMaterial({
      color: "#151a24",
      metalness: 0.45,
      roughness: 0.36,
    });

    this.glassMat = new THREE.MeshPhysicalMaterial({
      color: "#b7d1e3",
      metalness: 0.08,
      roughness: 0.14,
      transmission: 0.62,
      thickness: 0.5,
      transparent: true,
      opacity: 0.68,
      ior: 1.45,
    });
  }

  private buildAtrium() {
    // Sculptural Kinetic Armillary positioned cleanly with generous margin
    const sculpture = new THREE.Group();
    sculpture.position.set(0.05, -0.08, -1.8);
    sculpture.scale.setScalar(0.86);

    const outerGeo = new THREE.TorusGeometry(2.35, 0.065, 28, 120);
    this.armillaryOuter = new THREE.Mesh(outerGeo, this.titaniumMat);
    sculpture.add(this.armillaryOuter);

    const midGeo = new THREE.TorusGeometry(1.78, 0.055, 24, 100);
    this.armillaryMid = new THREE.Mesh(midGeo, this.brassMat);
    this.armillaryMid.rotation.set(Math.PI * 0.28, 0.35, 0);
    sculpture.add(this.armillaryMid);

    const innerGeo = new THREE.TorusGeometry(1.24, 0.12, 28, 96);
    this.armillaryInner = new THREE.Mesh(innerGeo, this.glassMat);
    this.armillaryInner.rotation.set(-Math.PI * 0.18, -0.45, 0.2);
    sculpture.add(this.armillaryInner);

    // Faceted Obsidian Geometric Core
    const coreGeo = new THREE.OctahedronGeometry(0.68, 0);
    this.armillaryCore = new THREE.Mesh(coreGeo, this.obsidianMat);
    sculpture.add(this.armillaryCore);

    // Subtle brass equatorial edge wire around core
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.76, 0)),
      new THREE.LineBasicMaterial({ color: "#c9a96e", transparent: true, opacity: 0.6 }),
    );
    this.armillaryCore.add(wire);

    this.heroGroup.add(sculpture);

    // Framed Floating Portrait Monolith (Karthik's real photo from karthikcm1.vercel.app)
    this.portraitGroup.position.set(3.4, -0.18, 0.45);
    this.portraitGroup.rotation.y = -0.22;
    this.portraitGroup.scale.setScalar(0.88);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.42, 2.94, 0.12), this.brassMat);
    this.portraitGroup.add(frame);

    const back = new THREE.Mesh(new THREE.BoxGeometry(2.36, 2.88, 0.14), this.obsidianMat);
    back.position.z = -0.02;
    this.portraitGroup.add(back);

    const portraitPlaceholder = new THREE.Mesh(
      new THREE.PlaneGeometry(2.22, 2.74),
      new THREE.MeshStandardMaterial({ color: "#1c2330", roughness: 0.5, metalness: 0.05 }),
    );
    portraitPlaceholder.position.z = 0.072;
    portraitPlaceholder.name = "portraitPlane";
    this.portraitGroup.add(portraitPlaceholder);

    // Delicate floating architectural corner brackets
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.94, 0.014, 10, 90), this.titaniumMat);
    halo.position.set(0, 0, -0.35);
    this.portraitGroup.add(halo);

    this.heroGroup.add(this.portraitGroup);
    this.scene.add(this.heroGroup);
  }

  private buildFoundations() {
    this.skillsGroup.position.set(-1.1, -11.6, -5.0);

    const heights = [3.0, 4.1, 2.6, 3.5];
    const xPos = [-2.55, -0.85, 0.85, 2.55];
    const zPos = [0.6, -0.35, -0.35, 0.6];

    for (let i = 0; i < 4; i++) {
      const pillar = new THREE.Group();
      pillar.position.set(xPos[i], (heights[i] - 3.2) / 2, zPos[i]);

      const shaft = new THREE.Mesh(
        new THREE.BoxGeometry(1.18, heights[i], 0.92),
        i % 2 === 0 ? this.obsidianMat : this.titaniumMat,
      );
      pillar.add(shaft);

      const brassCap = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.12, 0.98), this.brassMat);
      brassCap.position.y = heights[i] / 2 + 0.06;
      pillar.add(brassCap);

      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.08, 1.06), this.brassMat);
      plinth.position.y = -heights[i] / 2 - 0.04;
      pillar.add(plinth);

      // Vertical glowing glass spine
      const spine = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, heights[i] * 0.82, 0.96),
        this.glassMat,
      );
      pillar.add(spine);

      this.skillPillars.push(pillar);
      this.skillsGroup.add(pillar);
    }

    // Curved base disc underneath pillars
    const stageDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(4.4, 4.6, 0.14, 72),
      this.obsidianMat,
    );
    stageDisc.position.set(0, -1.78, 0.15);
    this.skillsGroup.add(stageDisc);

    const stageRim = new THREE.Mesh(new THREE.TorusGeometry(4.42, 0.02, 12, 96), this.brassMat);
    stageRim.rotation.x = Math.PI / 2;
    stageRim.position.set(0, -1.71, 0.15);
    this.skillsGroup.add(stageRim);

    this.scene.add(this.skillsGroup);
  }

  private buildPavilion() {
    this.galleryGroup.position.set(0, -16.35, -3.6);

    // Subtle circular architectural pedestal track
    const track = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.025, 16, 120), this.brassMat);
    track.rotation.x = Math.PI / 2;
    track.position.y = -1.65;
    this.galleryGroup.add(track);

    const upperTrack = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.015, 12, 120), this.titaniumMat);
    upperTrack.rotation.x = Math.PI / 2;
    upperTrack.position.y = 1.65;
    this.galleryGroup.add(upperTrack);

    // Build all 14 project plates immediately with crisp procedural textures
    PROJECTS.forEach((project, idx) => {
      const group = new THREE.Group();
      const angle = (idx / PROJECTS.length) * Math.PI * 2;
      const radius = 5.6;

      const frameMat = new THREE.MeshStandardMaterial({
        color: project.featured ? "#c9a96e" : "#7e8795",
        metalness: 0.9,
        roughness: 0.25,
        transparent: true,
        opacity: 1,
      });

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.58, 1.98, 0.08), frameMat);
      group.add(bezel);

      const initialTex = createProjectPlateTexture(project);
      const faceMat = new THREE.MeshStandardMaterial({
        map: initialTex,
        roughness: 0.34,
        metalness: 0.14,
        transparent: true,
        opacity: 1,
      });

      const front = new THREE.Mesh(new THREE.PlaneGeometry(2.46, 1.84), faceMat);
      front.position.z = 0.044;
      front.userData = { projectId: project.id };
      group.add(front);

      const back = new THREE.Mesh(new THREE.PlaneGeometry(2.46, 1.84), this.obsidianMat);
      back.rotation.y = Math.PI;
      back.position.z = -0.044;
      group.add(back);

      group.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
      group.rotation.y = angle;

      this.galleryGroup.add(group);
      this.plateHandles.push({
        project,
        group,
        frameMat,
        faceMat,
        hitMesh: front,
        baseScale: project.featured ? 1.06 : 0.96,
        visibleInFilter: true,
        currentOpacity: 1,
        currentHover: 0,
        targetAngle: angle,
        targetRadius: radius,
        targetY: 0,
      });
    });

    this.scene.add(this.galleryGroup);
  }

  private buildCredentials() {
    this.certsGroup.position.set(0, -23.4, -2.8);

    CERTIFICATIONS.forEach((cert, i) => {
      const slab = new THREE.Group();
      const offset = (i - 1) * 3.1;
      slab.position.set(offset, i === 1 ? 0.35 : -0.15, i === 1 ? 0.45 : -0.45);
      slab.rotation.y = (i - 1) * -0.22;

      const border = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.84, 0.11), this.brassMat);
      slab.add(border);

      const tex = createCertificateTexture(cert.code, cert.title, cert.subtitle);
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(2.56, 1.72),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3, metalness: 0.18 }),
      );
      face.position.z = 0.06;
      slab.add(face);

      const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.76, 0.06), this.obsidianMat);
      back.position.z = -0.04;
      slab.add(back);

      this.certSlabs.push(slab);
      this.certsGroup.add(slab);
    });

    this.scene.add(this.certsGroup);
  }

  private buildObservatory() {
    this.contactGroup.position.set(0, -30.6, -1.8);

    const arcGeo = new THREE.TorusGeometry(3.4, 0.055, 24, 120, Math.PI * 1.15);
    this.horizonArc = new THREE.Mesh(arcGeo, this.brassMat);
    this.horizonArc.rotation.z = -Math.PI * 0.075;
    this.contactGroup.add(this.horizonArc);

    const ringGeo = new THREE.TorusGeometry(2.35, 0.11, 28, 100);
    this.horizonRing = new THREE.Mesh(ringGeo, this.glassMat);
    this.horizonRing.rotation.x = Math.PI * 0.38;
    this.contactGroup.add(this.horizonRing);

    const sphere = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 1), this.obsidianMat);
    this.contactGroup.add(sphere);

    this.scene.add(this.contactGroup);
  }

  private buildAtmosphere() {
    const count = 280;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = Math.random() * 4 - 36 + i * 0.14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    this.dustMat = new THREE.PointsMaterial({
      color: "#d4b987",
      size: 0.045,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });

    const motes = new THREE.Points(geo, this.dustMat);
    this.scene.add(motes);
  }

  private loadTextures() {
    const loader = new THREE.ImageLoader();
    let pending = 1; // portrait
    const featured = this.plateHandles.filter((h) => Boolean(h.project.image));
    pending += featured.length;

    const done = () => {
      pending--;
      if (pending <= 0) {
        this.callbacks.onReady();
      }
    };

    // Load portrait image cleanly into hero frame
    const portraitTexLoader = new THREE.TextureLoader();
    portraitTexLoader.load(
      PROFILE.portrait,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        // Center-crop portrait cleanly for 2.22 x 2.74 frame
        const imgAspect = tex.image.width / tex.image.height;
        const frameAspect = 2.22 / 2.74;
        if (imgAspect > frameAspect) {
          const s = frameAspect / imgAspect;
          tex.repeat.set(s, 1);
          tex.offset.set((1 - s) / 2, 0);
        } else {
          const s = imgAspect / frameAspect;
          tex.repeat.set(1, s);
          tex.offset.set(0, (1 - s) * 0.65); // favor head/shoulders
        }
        const plane = this.portraitGroup.getObjectByName("portraitPlane") as THREE.Mesh | undefined;
        if (plane) {
          plane.material = new THREE.MeshStandardMaterial({
            map: tex,
            roughness: 0.48,
            metalness: 0.04,
          });
        }
        done();
      },
      undefined,
      done,
    );

    // Load bespoke generated editorial photography for TruthLens, Placement AI & KAURA
    featured.forEach((handle) => {
      loader.load(
        handle.project.image!,
        (img) => {
          const newTex = createProjectPlateTexture(handle.project, img);
          handle.faceMat.map?.dispose();
          handle.faceMat.map = newTex;
          handle.faceMat.needsUpdate = true;
          done();
        },
        undefined,
        done,
      );
    });
  }

  public applyTheme(theme: StudioTheme) {
    this.theme = theme;
    const isDark = theme === "nocturne";

    this.scene.background = new THREE.Color(isDark ? "#0b0e13" : "#f2eee6");
    this.fog.color.set(isDark ? "#0b0e13" : "#f2eee6");
    this.fog.density = isDark ? 0.036 : 0.028;

    this.fillLight.color.set(isDark ? "#d8e6f2" : "#fffaf0");
    this.fillLight.groundColor.set(isDark ? "#151921" : "#c7beb0");
    this.fillLight.intensity = isDark ? 0.92 : 1.35;

    this.keyLight.color.set(isDark ? "#fff0d8" : "#fff7e8");
    this.keyLight.intensity = isDark ? 2.4 : 2.1;

    this.rimLight.color.set(isDark ? "#6ea8c9" : "#4b7da3");
    this.rimLight.intensity = isDark ? 1.85 : 1.1;

    this.accentPoint.color.set(isDark ? "#c9a96e" : "#a87e3c");
    this.accentPoint.intensity = isDark ? 14 : 9;

    this.titaniumMat.color.set(isDark ? "#8e96a3" : "#707782");
    this.brassMat.color.set(isDark ? "#c9a96e" : "#a67d3d");
    this.obsidianMat.color.set(isDark ? "#151a24" : "#2d323b");
    this.glassMat.color.set(isDark ? "#b7d1e3" : "#dce8f2");
    this.dustMat.color.set(isDark ? "#d4b987" : "#8c6d38");
    this.dustMat.opacity = isDark ? 0.42 : 0.25;

    this.envMap?.dispose();
    this.envMap = createStudioEnvironment(this.renderer, theme);
    this.scene.environment = this.envMap;
  }

  public setScrollProgress(p: number) {
    this.targetScroll = Math.max(0, Math.min(1, p));
  }

  public setPavilionMuted(muted: boolean) {
    this.pavilionMuted = muted;
    if (muted && this.hoveredPlate) {
      this.hoveredPlate = null;
      this.callbacks.onHoverProject(null, 0, 0);
    }
  }

  public setFilter(category: "All" | ProjectCategory) {
    this.activeFilter = category;
    const matching = this.plateHandles.filter(
      (h) => category === "All" || h.project.category === category,
    );

    const step = matching.length > 0 ? (Math.PI * 2) / Math.max(matching.length, 1) : 0;
    let mIdx = 0;

    this.plateHandles.forEach((h) => {
      const match = category === "All" || h.project.category === category;
      h.visibleInFilter = match;
      if (match) {
        h.targetAngle = mIdx * step;
        h.targetRadius = category === "All" ? 5.6 : Math.max(3.6, matching.length * 0.68);
        h.targetY = 0;
        mIdx++;
      } else {
        h.targetRadius = 7.6;
        h.targetY = -2.2;
      }
    });

    this.activeSlot = 0;
    this.targetCarouselAngle = 0;
    this.emitActiveProject(true);
  }

  public stepCarousel(delta: number) {
    const matching = this.plateHandles.filter((h) => h.visibleInFilter);
    if (matching.length === 0) return;
    this.activeSlot = (this.activeSlot + delta + matching.length) % matching.length;
    const step = (Math.PI * 2) / matching.length;
    this.targetCarouselAngle = -this.activeSlot * step;
    this.emitActiveProject();
  }

  public focusProjectById(id: string) {
    const matching = this.plateHandles.filter((h) => h.visibleInFilter);
    const idx = matching.findIndex((h) => h.project.id === id);
    if (idx === -1) return;
    this.activeSlot = idx;
    const step = (Math.PI * 2) / matching.length;
    this.targetCarouselAngle = -idx * step;
    this.emitActiveProject();
  }

  private emitActiveProject(force = false) {
    const matching = this.plateHandles.filter((h) => h.visibleInFilter);
    if (matching.length === 0) return;
    const safe = ((this.activeSlot % matching.length) + matching.length) % matching.length;
    const current = matching[safe].project;
    if (force || current.id !== this.lastReportedActiveId || matching.length !== this.lastReportedTotal) {
      this.lastReportedActiveId = current.id;
      this.lastReportedTotal = matching.length;
      this.callbacks.onActiveIndexChange(current, safe + 1, matching.length);
    }
  }

  public startCarouselDrag(clientX: number) {
    this.isDraggingCarousel = true;
    this.dragMoved = false;
    this.dragStartX = clientX;
    this.dragStartAngle = this.targetCarouselAngle;
  }

  public moveCarouselDrag(clientX: number) {
    if (!this.isDraggingCarousel) return;
    const dx = clientX - this.dragStartX;
    if (Math.abs(dx) > 6) this.dragMoved = true;
    this.targetCarouselAngle = this.dragStartAngle + dx * 0.0052;
    this.syncSlotFromAngle();
  }

  public endCarouselDrag() {
    if (!this.isDraggingCarousel) return;
    this.isDraggingCarousel = false;
    const matching = this.plateHandles.filter((h) => h.visibleInFilter);
    if (matching.length > 0 && this.dragMoved) {
      const step = (Math.PI * 2) / matching.length;
      const snapped = Math.round(-this.targetCarouselAngle / step);
      this.activeSlot = ((snapped % matching.length) + matching.length) % matching.length;
      this.targetCarouselAngle = -snapped * step;
      this.emitActiveProject();
    }
  }

  private syncSlotFromAngle() {
    const matching = this.plateHandles.filter((h) => h.visibleInFilter);
    if (matching.length === 0) return;
    const step = (Math.PI * 2) / matching.length;
    const raw = Math.round(-this.targetCarouselAngle / step);
    const wrapped = ((raw % matching.length) + matching.length) % matching.length;
    if (wrapped !== this.activeSlot) {
      this.activeSlot = wrapped;
      this.emitActiveProject();
    }
  }

  public tryClickAt(clientX: number, clientY: number): boolean {
    if (this.dragMoved || this.pavilionMuted) return false;
    this.updatePointerNDC(clientX, clientY);
    const hit = this.pickProjectPlate();
    if (hit) {
      this.focusProjectById(hit.project.id);
      this.callbacks.onSelectProject(hit.project);
      return true;
    }
    return false;
  }

  private updatePointerNDC(clientX: number, clientY: number) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.screenPointer.x = clientX;
    this.screenPointer.y = clientY;
  }

  private pickProjectPlate(): PlateHandle | null {
    // Only raycast when reasonably near the Pavilion chapter and not in Index List mode
    if (this.pavilionMuted || this.smoothScroll < 0.34 || this.smoothScroll > 0.72) return null;
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const activeMeshes = this.plateHandles
      .filter((h) => h.visibleInFilter)
      .map((h) => h.hitMesh);
    const hits = this.raycaster.intersectObjects(activeMeshes, false);
    if (hits.length === 0) return null;
    const id = hits[0].object.userData.projectId as string;
    return this.plateHandles.find((h) => h.project.id === id) ?? null;
  }

  private onResize = () => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.updateCameraForAspect(w, h);
  };

  private updateCameraForAspect(w: number, h: number) {
    const aspect = w / h;
    this.camera.aspect = aspect;
    this.camera.fov = aspect < 0.75 ? 58 : aspect < 1.1 ? 48 : 42;
    this.camera.updateProjectionMatrix();

    // Gently shift hero portrait on narrow screens so it frames harmoniously
    if (aspect < 0.85) {
      this.portraitGroup.position.set(0.0, 2.25, -1.8);
      this.portraitGroup.scale.setScalar(0.72);
      this.portraitGroup.rotation.y = 0;
    } else {
      this.portraitGroup.position.set(3.4, -0.18, 0.45);
      this.portraitGroup.scale.setScalar(0.88);
      this.portraitGroup.rotation.y = -0.22;
    }
  }

  private onPointerMove = (e: PointerEvent) => {
    this.updatePointerNDC(e.clientX, e.clientY);
  };

  private bindEvents() {
    window.addEventListener("resize", this.onResize, { passive: true });
    window.addEventListener("pointermove", this.onPointerMove, { passive: true });
  }

  private animate = () => {
    if (this.destroyed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.getElapsedTime();
    const motion = this.reducedMotion ? 0.15 : 1;

    // Smoothly damp scroll and pointer
    this.smoothScroll += (this.targetScroll - this.smoothScroll) * Math.min(1, dt * 5.2);
    this.smoothPointer.lerp(this.pointerNDC, Math.min(1, dt * 4.5));

    // Camera choreography along smooth Catmull-Rom spline
    this.tmpCurvePos.getPoint(this.smoothScroll, this.tmpPos);
    this.tmpCurveLook.getPoint(this.smoothScroll, this.tmpLook);

    // Subtle pointer parallax offset
    this.tmpPos.x += this.smoothPointer.x * 0.36 * motion;
    this.tmpPos.y += this.smoothPointer.y * 0.2 * motion;

    this.camera.position.lerp(this.tmpPos, Math.min(1, dt * 6));
    this.camera.lookAt(this.tmpLook);

    // Chapter 01: Atrium Armillary + Portrait float
    this.armillaryOuter.rotation.y = t * 0.16 * motion + this.smoothPointer.x * 0.18;
    this.armillaryOuter.rotation.x = Math.sin(t * 0.22) * 0.14 * motion;
    this.armillaryMid.rotation.z = -t * 0.24 * motion;
    this.armillaryMid.rotation.x = Math.PI * 0.28 + Math.cos(t * 0.19) * 0.18 * motion;
    this.armillaryInner.rotation.y = -t * 0.34 * motion;
    this.armillaryCore.rotation.y = t * 0.42 * motion;
    this.armillaryCore.rotation.x = t * 0.2 * motion;

    if (this.camera.aspect >= 0.85) {
      this.portraitGroup.position.y = -0.18 + Math.sin(t * 0.7) * 0.1 * motion;
      this.portraitGroup.rotation.y = -0.22 + this.smoothPointer.x * 0.1;
      this.portraitGroup.rotation.x = -this.smoothPointer.y * 0.04;
    }

    // Chapter 02: Skill Pillars breathing motion
    this.skillPillars.forEach((p, idx) => {
      p.position.y += Math.sin(t * 0.8 + idx * 1.1) * 0.0016 * motion;
      p.rotation.y = Math.sin(t * 0.35 + idx) * 0.08 * motion;
    });

    // Chapter 03: Interactive 3D Pavilion Carousel
    this.carouselAngle += (this.targetCarouselAngle - this.carouselAngle) * Math.min(1, dt * 6.5);
    this.galleryGroup.rotation.y = this.carouselAngle;

    const hovered = this.pickProjectPlate();
    if (hovered !== this.hoveredPlate) {
      this.hoveredPlate = hovered;
      this.callbacks.onHoverProject(
        hovered ? hovered.project : null,
        this.screenPointer.x,
        this.screenPointer.y,
      );
    } else if (hovered) {
      this.callbacks.onHoverProject(hovered.project, this.screenPointer.x, this.screenPointer.y);
    }

    this.plateHandles.forEach((h) => {
      const isHovered = h === hovered;
      h.currentHover += ((isHovered ? 1 : 0) - h.currentHover) * Math.min(1, dt * 9);
      const targetOp = this.pavilionMuted ? 0.12 : h.visibleInFilter ? 1 : 0.08;
      h.currentOpacity += (targetOp - h.currentOpacity) * Math.min(1, dt * 5.5);

      const radial = h.targetRadius + h.currentHover * 0.52;
      const desiredX = Math.sin(h.targetAngle) * radial;
      const desiredZ = Math.cos(h.targetAngle) * radial;
      const desiredY = h.targetY + Math.sin(t * 0.9 + h.targetAngle * 2) * 0.06 * motion;

      h.group.position.x += (desiredX - h.group.position.x) * Math.min(1, dt * 5);
      h.group.position.z += (desiredZ - h.group.position.z) * Math.min(1, dt * 5);
      h.group.position.y += (desiredY - h.group.position.y) * Math.min(1, dt * 5);
      h.group.rotation.y += (h.targetAngle - h.group.rotation.y) * Math.min(1, dt * 5);

      const s = h.baseScale * (h.visibleInFilter ? 1 : 0.72) * (1 + h.currentHover * 0.08);
      h.group.scale.setScalar(s);

      h.faceMat.opacity = h.currentOpacity;
      h.frameMat.opacity = h.currentOpacity;
      if (isHovered || h.project.featured) {
        h.frameMat.color.set(this.theme === "nocturne" ? "#c9a96e" : "#a67d3d");
      } else {
        h.frameMat.color.set(this.theme === "nocturne" ? "#6d7685" : "#808791");
      }
      h.frameMat.emissive.set(isHovered ? "#c9a96e" : "#000000");
      h.frameMat.emissiveIntensity = isHovered ? 0.35 : 0;
    });

    // Chapter 04: Floating Certification Slabs
    this.certSlabs.forEach((slab, idx) => {
      slab.position.y = (idx === 1 ? 0.35 : -0.15) + Math.sin(t * 0.65 + idx * 1.4) * 0.14 * motion;
      slab.rotation.x = Math.cos(t * 0.4 + idx) * 0.04 * motion;
    });

    // Chapter 05: Observatory Horizon Arc
    this.horizonArc.rotation.z = -Math.PI * 0.075 + Math.sin(t * 0.25) * 0.06 * motion;
    this.horizonRing.rotation.z = t * 0.18 * motion;

    // Gentle point light drift for subtle studio life
    this.accentPoint.position.set(
      Math.sin(t * 0.3) * 4,
      -2 - this.smoothScroll * 18,
      4.5 + Math.cos(t * 0.25) * 2,
    );

    this.renderer.render(this.scene, this.camera);
  };

  public getActiveFilter(): "All" | ProjectCategory {
    return this.activeFilter;
  }

  public dispose() {
    this.destroyed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("pointermove", this.onPointerMove);
    this.envMap?.dispose();
    this.brushedTex.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
