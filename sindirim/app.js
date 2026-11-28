// --- İÇERİK VE ORGAN BİLGİLERİ ---
const digestiveData = {
    kus: {
        badge: "Mavis <3",
        category: "KANATLI OMURGALI",
        titleTop: "Kuşta",
        titleBottom: "Sindirim",
        cards: [
            {
                num: "01",
                title: "Gaga ve Kursak",
                desc: "Dişleri olmayan kuşlar gaga ile aldıkları besinleri kursakta depolayıp yumuşatır."
            },
            {
                num: "02",
                title: "Bezli Mide ve Taşlık",
                desc: "Bezli midede enzimlerle ıslatılan besinler, kaslı taşlıkta yutulan küçük taşlarla öğütülür."
            },
            {
                num: "03",
                title: "Çift Kör Bağırsak ve Kloak",
                desc: "İnce bağırsakta emilim tamamlanır; sindirim, boşaltım ve üreme açıklığı olan kloak ile sonlanır."
            }
        ],
        comparison: "<strong>İnekler:</strong> Selülozu sindirmek için 4 bölmeli mideye ve geviş getirme özelliğine sahiptir. <strong>İnsan ve köpek:</strong> Besinleri ağızda dişleriyle parçalar; kuşlarda dişlerin görevini taşlık üstlenir.",
        defaultOrgan: {
            name: "Taşlık (Kaslı Mide)",
            desc: "Dişlerin görevini üstlenen kalın kaslı organdır. İçindeki küçük taş taneleriyle sert tohumları mekanik olarak öğütür."
        },
        organs: [
            { id: "yemek_kus", label: "Yemek borusu", desc: "Gaga ile alınan besinleri kursağa ileten esnek kanaldır." },
            { id: "kursak", label: "Kursak", desc: "Besinlerin geçici olarak depolandığı ve yumuşatıldığı kesedir." },
            { id: "karaciger_kus", label: "Karaciğer", desc: "Yağların sindirimine yardımcı safra salgısını üretir." },
            { id: "bezlimide", label: "Bezli mide", desc: "Sindirim enzimleri ve mide asidi salgılayarak kimyasal sindirimi başlatır." },
            { id: "taslik", label: "Taşlık", desc: "Güçlü kas kasılmaları ve yutulan minik taşlarla besinleri ezer." },
            { id: "ince_kus", label: "İnce bağırsak", desc: "Besin yapı taşlarının kana emildiği kıvrımlı kanaldır." },
            { id: "kor_kus", label: "Çift kör bağırsak", desc: "İnce ve kalın bağırsak birleşiminde yer alan, selüloz ve su emilimine katkı sağlayan iki kesedir." },
            { id: "kloak", label: "Kloak", desc: "Sindirim, boşaltım ve üreme ürünlerinin atıldığı ortak açıklıktır." }
        ]
    },
    inek: {
        badge: "Gevişgetiren 3D",
        category: "GEVİŞGETİREN MEMELİ",
        titleTop: "İnekte",
        titleBottom: "Sindirim",
        cards: [
            {
                num: "01",
                title: "Dört Bölmeli Mide",
                desc: "Mide; işkembe, börkenek, kırkbayır ve şirden bölümlerinden oluşur. Her bölüm sindirimin farklı bir aşamasında görev alır."
            },
            {
                num: "02",
                title: "Mikroorganizma İşbirliği",
                desc: "İşkembe ve börkenekteki mikroorganizmalar, otlardaki selülozun parçalanmasına yardımcı olur."
            },
            {
                num: "03",
                title: "Geviş Getirme",
                desc: "Besin ağızdan yutulup geri getirilir, yeniden çiğnenir ve tekrar yutularak sindirime devam edilir."
            }
        ],
        comparison: "<strong>İnsan ve köpek:</strong> Tek bölmeli mideye sahiptir. İnsan otçul ve etçil besinleri karma sindirim yapısıyla işler; köpek etçil besinlere daha uygun kısa bağırsaklara sahiptir. <strong>Kuşlar:</strong> Dişleri yoktur. Besini kursakta depolar ve taşlıkta mekanik olarak öğütür.",
        defaultOrgan: {
            name: "İşkembe (Rumen)",
            desc: "Midenin en büyük bölümüdür. Selüloz sindiren faydalı mikroorganizmalar burada yaşar."
        },
        organs: [
            { id: "yemek_inek", label: "Yemek borusu", desc: "Besini işkembeye taşır ve geviş getirme sırasında ağza geri gönderir." },
            { id: "iskembe", label: "İşkembe", desc: "Midenin en büyük bölümüdür. Selülozun fermente edildiği yerdir." },
            { id: "borkenek", label: "Börkenek", desc: "Petek görünümlü yapısıyla besinin geviş için ağza geri gönderilmesini sağlar." },
            { id: "kirkbayir", label: "Kırkbayır", desc: "Yapraklı katmanlarıyla besindeki fazla suyun ve minerallerin emilmesini sağlar." },
            { id: "sirden", label: "Şirden", desc: "Gerçek mide bölümüdür. Asit ve enzim salgılayarak proteinleri sindirir." },
            { id: "bagirsak_inek", label: "Bağırsaklar", desc: "Besin emiliminin tamamlandığı uzun bağırsak kıvrımlarıdır." }
        ]
    },
    insan: {
        badge: "İnsan Anatomisi 3D",
        category: "HEPÇİL MEMELİ",
        titleTop: "İnsanda",
        titleBottom: "Sindirim",
        cards: [
            {
                num: "01",
                title: "Ağızda Başlayan Sindirim",
                desc: "Dişler besinleri mekanik olarak parçalarken, tükürükteki amilaz enzimi karbonhidratların kimyasal sindirimini başlatır."
            },
            {
                num: "02",
                title: "Tek Bölmeli Asidik Mide",
                desc: "Mide özsuyundaki hidroklorik asit ve pepsin enzimi proteinlerin sindirimini başlatır."
            },
            {
                num: "03",
                title: "Uzun İnce Bağırsak",
                desc: "Karaciğer ve pankreas salgılarıyla sindirim tamamlanır; villuslar sayesinde yüksek yüzey alanıyla emilim sağlanır."
            }
        ],
        comparison: "<strong>İnekler:</strong> Selülozu sindirebilir ve 4 bölmeli mideye sahiptir; insan selülozu sindiremez. <strong>Köpekler:</strong> İnsanlara göre daha kısa bağırsaklara ve daha güçlü mide asidine sahiptir.",
        defaultOrgan: {
            name: "Mide",
            desc: "Tek bölmeli kaslı yapıdır. Proteinlerin kimyasal sindirimini başlatır ve mikropları asidik ortamıyla etkisiz hale getirir."
        },
        organs: [
            { id: "yemek_insan", label: "Yemek borusu", desc: "Peristaltik hareketlerle lokmayı mideye iletir." },
            { id: "karaciger_insan", label: "Karaciğer", desc: "Yağların mekanik sindirimini sağlayan safra sıvısını üretir." },
            { id: "mide_insan", label: "Mide", desc: "Protein sindirimini başlatan enzimler ve hidroklorik asit salgılar." },
            { id: "ince_insan", label: "İnce bağırsak", desc: "Sindirimin tamamlandığı ve besinlerin kana emildiği yaklaşık 6 metrelik kanaldır." },
            { id: "kalin_insan", label: "Kalın bağırsak", desc: "Su ve minerallerin emilimini tamamlayarak atıkları dışkı haline getirir." }
        ]
    },
    kopek: {
        badge: "Etçil Memeli 3D",
        category: "ETÇİL MEMELİ",
        titleTop: "Köpekte",
        titleBottom: "Sindirim",
        cards: [
            {
                num: "01",
                title: "Parçalayıcı Dişler",
                desc: "Köpeklerin çene yapısı yan hareket yapmaz; kesici ve köpek dişleri eti koparmaya ve yutmaya uygundur."
            },
            {
                num: "02",
                title: "Yüksek Mide Asidi",
                desc: "Genişleyebilen tek bölmeli mideleri çok güçlü hidroklorik asit üretir; et ve kemik dokularını kolayca eritir."
            },
            {
                num: "03",
                title: "Kısa Bağırsak Kanalı",
                desc: "Et ve yağların sindirimi hızlı olduğu için bağırsakları otçullara kıyasla oldukça kısadır."
            }
        ],
        comparison: "<strong>İnekler:</strong> Bitkisel selülozu fermente etmek için çok uzun bağırsaklara ve 4 bölmeli mideye sahiptir. <strong>İnsanlar:</strong> Tükürüklerinde karbonhidrat sindiren amilaz enzimi yoğundur; köpeklerde sindirim midede yoğunlaşır.",
        defaultOrgan: {
            name: "Asidik Mide",
            desc: "Vücut ağırlığına oranla büyük ve esnektir. Çok düşük pH değeri ile proteinleri hızla parçalar."
        },
        organs: [
            { id: "yemek_kopek", label: "Yemek borusu", desc: "Büyük et parçalarının çiğnenmeden mideye iletilmesini sağlayan geniş kanaldır." },
            { id: "mide_kopek", label: "Asidik mide", desc: "pH 1-2 seviyesindeki güçlü asidiyle proteinleri ve sert dokuları parçalar." },
            { id: "ince_kopek", label: "Kısa ince bağırsak", desc: "Protein ve yağ emiliminin hızlıca gerçekleştiği kısa bağırsak bölümüdür." },
            { id: "kalin_kopek", label: "Kalın bağırsak", desc: "Suyun geri emilimini sağlayarak atıkları rektuma iletir." }
        ]
    }
};

// --- THREE.JS SAHNE KURULUMU ---
const canvas = document.getElementById('canvas3d');
const stage = document.getElementById('visualStage');
const labelsLayer = document.getElementById('labelsLayer');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, stage.clientWidth / stage.clientHeight, 0.1, 100);
camera.position.set(0, 0.35, 5.4);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setSize(stage.clientWidth, stage.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.minDistance = 2.2;
controls.maxDistance = 9.5;

// Işıklar
scene.add(new THREE.AmbientLight(0xffffff, 0.9));

const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
keyLight.position.set(4, 6, 6);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xffb482, 0.7);
rimLight.position.set(-5, -2, -4);
scene.add(rimLight);

// Raycaster (Doğrudan 3D organ tıklama algılama)
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

let activeGroup = new THREE.Group();
scene.add(activeGroup);

let anchorObjects = [];
let clickableMeshes = [];
let currentSpecies = 'kus';

// --- YARDIMCI GEOMETRİ FONKSİYONLARI ---
function polyMat(color, opacity = 1, transparent = false) {
    return new THREE.MeshStandardMaterial({
        color,
        flatShading: true,
        roughness: 0.52,
        metalness: 0.08,
        transparent,
        opacity,
        depthWrite: !transparent,
        side: transparent ? THREE.FrontSide : THREE.DoubleSide
    });
}

// LatheGeometry ile organik vücut profili oluşturma (X ekseni boyunca yatırılmış)
function createOrganicBody(profilePoints, radialSegments, material) {
    const pts = profilePoints.map(p => new THREE.Vector2(p[0], p[1]));
    const geo = new THREE.LatheGeometry(pts, radialSegments);
    geo.rotateZ(-Math.PI / 2); // Y ekseninden X eksenine yatır
    const nonIndexed = geo.toNonIndexed();
    nonIndexed.computeVertexNormals();
    return new THREE.Mesh(nonIndexed, material);
}

function registerOrgan(group, mesh, organId, labelPos) {
    mesh.userData.organId = organId;
    group.add(mesh);
    clickableMeshes.push(mesh);

    const anchor = new THREE.Object3D();
    anchor.position.copy(labelPos);
    group.add(anchor);
    anchorObjects.push({ id: organId, anchor, mesh });
}

function addBirdConnector(group, points, radius = 0.055, color = 0xe8a574) {
    const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
    const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 18, radius, 8, false),
        polyMat(color)
    );
    group.add(tube);
    return tube;
}

function addHumanConnector(group, points, radius = 0.052, color = 0xe89262) {
    const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
    const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 18, radius, 7, false),
        polyMat(color)
    );
    group.add(tube);
    return tube;
}

// =========================================================
// 1. KUŞ MODELİ ("MAVİŞ <3" LOW-POLY MUHABBET KUŞU)
// =========================================================
function buildBirdModel() {
    const g = new THREE.Group();

    // Organik Kuş Gövdesi (LatheGeometry ile göğüs şişkinliği ve kuyruk sokumu)
    const bodyProfile = [
        [0.01, -1.25], // Gaga/boyun birleşimi
        [0.62, -0.95], // Göğüs önü
        [0.98, -0.35], // Göğüs altı
        [1.06,  0.20], // Gövde ortası
        [0.92,  0.75], // Sırt/karın arkası
        [0.52,  1.25], // Kuyruk kökü
        [0.01,  1.45]
    ];
    const bodyMesh = createOrganicBody(bodyProfile, 14, polyMat(0x88a2c2, 0.30, true));
    bodyMesh.scale.set(1, 0.96, 0.88);
    bodyMesh.position.set(0.15, -0.1, 0);
    g.add(bodyMesh);

    // Kafa (Beyaz köşeli low-poly küre)
    const headGeo = new THREE.IcosahedronGeometry(0.68, 2);
    const headMesh = new THREE.Mesh(headGeo, polyMat(0xf4f7fb, 0.94, true));
    headMesh.position.set(-0.98, 0.48, 0);
    g.add(headMesh);

    // Gaga (Üst kavisli ve alt gaga)
    const upperBeak = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.42, 5), polyMat(0xe5a967));
    upperBeak.rotation.z = Math.PI / 2 + 0.28;
    upperBeak.position.set(-1.68, 0.40, 0);
    g.add(upperBeak);

    const lowerBeak = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 5), polyMat(0xc48245));
    lowerBeak.rotation.z = Math.PI / 2 - 0.22;
    lowerBeak.position.set(-1.60, 0.29, 0);
    g.add(lowerBeak);

    // Gözler, Mavi Yanak Benekleri, Gerdan Noktaları ve Dalgalı Kanat Çizgileri
    [-1, 1].forEach(side => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), polyMat(0x141824));
        eye.position.set(-1.34, 0.56, side * 0.50);
        g.add(eye);

        const glint = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), polyMat(0xffffff));
        glint.position.set(-1.38, 0.59, side * 0.54);
        g.add(glint);

        // Mavi yanak lekesi
        const cheek = new THREE.Mesh(new THREE.IcosahedronGeometry(0.10, 0), polyMat(0x4ea8de));
        cheek.scale.set(1.2, 0.65, 0.45);
        cheek.position.set(-1.26, 0.30, side * 0.58);
        g.add(cheek);

        // Gerdan benekleri
        for (let i = 0; i < 3; i++) {
            const dot = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 0), polyMat(0x6c639c));
            dot.position.set(-1.12 + i * 0.14, 0.10 - i * 0.04, side * (0.60 - i * 0.05));
            g.add(dot);
        }

        // Ense çizgileri
        for (let s = 0; s < 4; s++) {
            const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.024, 0.035), polyMat(0x1f2430));
            stripe.position.set(-0.56, 0.66 - s * 0.11, side * 0.49);
            stripe.rotation.y = side * -0.42;
            g.add(stripe);
        }

        // Kanat dalgalı desenleri
        for (let w = 0; w < 3; w++) {
            const curve = new THREE.CatmullRomCurve3([
                new THREE.Vector3(-0.15 + w * 0.15, 0.42 - w * 0.34, side * 0.85),
                new THREE.Vector3(0.45 + w * 0.10, 0.50 - w * 0.34, side * 0.90),
                new THREE.Vector3(1.10 + w * 0.08, 0.34 - w * 0.34, side * 0.72)
            ]);
            const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.025, 5, false), polyMat(0x222634));
            g.add(tube);
        }
    });

    // Kuyruk ve Bacaklar
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.35, 5), polyMat(0x526d8a, 0.85, true));
    tail.rotation.z = -Math.PI / 2 - 0.18;
    tail.position.set(1.95, -0.25, 0);
    g.add(tail);

    [-0.20, 0.20].forEach(zPos => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.52, 5), polyMat(0xd4a387));
        leg.position.set(0.15, -1.18, zPos);
        g.add(leg);

        const foot = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 4), polyMat(0xd4a387));
        foot.rotation.z = Math.PI / 2;
        foot.position.set(0.08, -1.44, zPos);
        g.add(foot);
    });

    // --- İÇ ORGANLAR ---
    const esoCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.12, 0.25, 0),
        new THREE.Vector3(-0.78, -0.05, 0),
        new THREE.Vector3(-0.52, -0.34, 0)
    ]);
    registerOrgan(
        g,
        new THREE.Mesh(new THREE.TubeGeometry(esoCurve, 12, 0.06, 6, false), polyMat(0xe59a62)),
        'yemek_kus',
        new THREE.Vector3(-0.85, -0.02, 0.15)
    );

    const kursak = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), polyMat(0xf0a36b));
    kursak.scale.set(1.1, 1.25, 0.9);
    kursak.position.set(-0.56, -0.38, 0.04);
    registerOrgan(g, kursak, 'kursak', new THREE.Vector3(-0.56, -0.42, 0.25));

    // Kursaktan bezli mideye kısa anatomik geçiş
    addBirdConnector(g, [
        [-0.56, -0.50, 0.04],
        [-0.42, -0.45, 0.02],
        [-0.22, -0.42, 0.01],
        [-0.08, -0.34, 0]
    ], 0.065, 0xe59a62);

    const liver = new THREE.Mesh(new THREE.IcosahedronGeometry(0.25, 1), polyMat(0x9e3f24));
    liver.scale.set(1.3, 0.85, 1.0);
    liver.position.set(0.05, 0.04, 0.14);
    registerOrgan(g, liver, 'karaciger_kus', new THREE.Vector3(0.05, 0.12, 0.30));

    // Karaciğerden sindirim kanalına küçük safra kanalı
    addBirdConnector(g, [
        [0.02, -0.02, 0.14],
        [-0.02, -0.12, 0.10],
        [-0.05, -0.24, 0.05],
        [-0.08, -0.34, 0]
    ], 0.025, 0x8f8f42);

    const proventriculus = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.13, 0.32, 6), polyMat(0xd97a48));
    proventriculus.rotation.z = 0.6;
    proventriculus.position.set(-0.08, -0.34, 0);
    registerOrgan(g, proventriculus, 'bezlimide', new THREE.Vector3(-0.08, -0.38, 0.22));

    const gizzard = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 1), polyMat(0xc45d31));
    gizzard.scale.set(1.15, 1.0, 0.95);
    gizzard.position.set(0.32, -0.36, 0);
    registerOrgan(g, gizzard, 'taslik', new THREE.Vector3(0.35, -0.30, 0.26));

    // Bezli mide ile taşlık arasındaki açıkta kalan geçiş
    addBirdConnector(g, [
        [0.06, -0.34, 0],
        [0.17, -0.36, 0],
        [0.27, -0.36, 0],
        [0.32, -0.36, 0]
    ], 0.075, 0xd97a48);

    const intCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.32, -0.48, 0),
        new THREE.Vector3(0.20, -0.68, 0.08),
        new THREE.Vector3(-0.02, -0.82, 0.12),
        new THREE.Vector3(0.30, -0.92, 0.02),
        new THREE.Vector3(0.62, -0.78, -0.04),
        new THREE.Vector3(0.78, -0.62, 0.02),
        new THREE.Vector3(0.92, -0.48, 0)
    ]);
    registerOrgan(
        g,
        new THREE.Mesh(new THREE.TubeGeometry(intCurve, 16, 0.055, 6, false), polyMat(0xe8a574)),
        'ince_kus',
        new THREE.Vector3(0.30, -0.94, 0.16)
    );

    // Çift kör bağırsak: bağırsak birleşim noktasına simetrik iki kese
    [-0.16, 0.16].forEach(zPos => {
        const cecum = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.34, 7), polyMat(0xb86235));
        cecum.rotation.z = -1.05;
        cecum.position.set(0.82, -0.62, zPos);
        registerOrgan(g, cecum, 'kor_kus', new THREE.Vector3(0.82, -0.66, zPos + 0.12));
    });

    addBirdConnector(g, [
        [0.92, -0.48, 0],
        [1.00, -0.46, 0],
        [1.08, -0.42, 0]
    ], 0.065, 0xe8a574);

    const cloaca = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 0), polyMat(0x8c4220));
    cloaca.position.set(1.08, -0.42, 0);
    registerOrgan(g, cloaca, 'kloak', new THREE.Vector3(1.12, -0.42, 0.16));

    g.rotation.y = 0.26;
    return g;
}

// =========================================================
// 2. GERÇEKÇİ ANATOMİK İNEK 3D MODELİ
// =========================================================
function buildCowModel() {
    const g = new THREE.Group();

    // Organik İnek Gövdesi (Omuz hörgücü, geniş karın ve sağrı profili)
    const cowProfile = [
        [0.01, -1.45], // Göğüs önü
        [0.72, -1.25], // Ön göğüs
        [0.98, -0.65], // Omuz
        [1.06,  0.10], // Geniş karın / işkembe bölgesi
        [1.02,  0.85], // Arka karın
        [0.82,  1.35], // Sağrı
        [0.01,  1.52]
    ];
    const torso = createOrganicBody(cowProfile, 14, polyMat(0xd4a373, 0.26, true));
    torso.scale.set(1, 0.94, 0.80);
    torso.position.set(0.15, 0.10, 0);
    g.add(torso);

    // Boyun ve İnek Kafası (Burun ucu geniş, alın belirgin)
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 0.75, 8), polyMat(0xd4a373, 0.28, true));
    neck.rotation.z = 1.15;
    neck.position.set(-1.35, 0.35, 0);
    g.add(neck);

    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 1), polyMat(0xe6ccb2, 0.45, true));
    head.scale.set(1.35, 0.88, 0.78);
    head.position.set(-1.82, 0.48, 0);
    g.add(head);

    const muzzle = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), polyMat(0xf2d5c4, 0.65, true));
    muzzle.scale.set(1.0, 0.85, 0.95);
    muzzle.position.set(-2.28, 0.36, 0);
    g.add(muzzle);

    // Boynuzlar, Kulaklar, Gözler ve 4 Bacak
    [-1, 1].forEach(side => {
        // Kavisli boynuz
        const hornCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-1.65, 0.78, side * 0.25),
            new THREE.Vector3(-1.60, 1.02, side * 0.42),
            new THREE.Vector3(-1.75, 1.15, side * 0.38)
        ]);
        const horn = new THREE.Mesh(new THREE.TubeGeometry(hornCurve, 8, 0.05, 5, false), polyMat(0xf5ebe0, 0.75, true));
        g.add(horn);

        // Kulak
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.30, 4), polyMat(0xd4a373, 0.5, true));
        ear.rotation.x = side * 1.2;
        ear.position.set(-1.65, 0.62, side * 0.44);
        g.add(ear);

        // Göz
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), polyMat(0x1d1e22));
        eye.position.set(-1.92, 0.56, side * 0.33);
        g.add(eye);

        // Ön ve Arka Bacaklar (Üst baldır + alt incik + toynak)
        [-0.85, 1.05].forEach(xPos => {
            const upperLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.10, 0.65, 6), polyMat(0xc49264, 0.32, true));
            upperLeg.position.set(xPos, -0.82, side * 0.38);
            g.add(upperLeg);

            const lowerLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.65, 6), polyMat(0xb08054, 0.38, true));
            lowerLeg.position.set(xPos, -1.42, side * 0.38);
            g.add(lowerLeg);

            const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.12, 6), polyMat(0x3d3532, 0.7, true));
            hoof.position.set(xPos, -1.78, side * 0.38);
            g.add(hoof);
        });
    });

    // Kuyruk
    const tailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.62, 0.55, 0),
        new THREE.Vector3(1.85, 0.15, 0),
        new THREE.Vector3(1.82, -0.55, 0)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 10, 0.04, 5, false), polyMat(0xb08054, 0.5, true)));

    // --- İÇ ORGANLAR (4 Bölmeli Mide + Bağırsaklar) ---
    const esoCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.05, 0.35, 0),
        new THREE.Vector3(-1.30, 0.25, 0),
        new THREE.Vector3(-0.45, 0.15, 0)
    ]);
    registerOrgan(
        g,
        new THREE.Mesh(new THREE.TubeGeometry(esoCurve, 12, 0.065, 6, false), polyMat(0xe59a62)),
        'yemek_inek',
        new THREE.Vector3(-1.25, 0.32, 0.18)
    );

    const rumen = new THREE.Mesh(new THREE.IcosahedronGeometry(0.68, 1), polyMat(0xc96b3b));
    rumen.scale.set(1.25, 0.95, 0.85);
    rumen.position.set(0.15, 0.22, -0.08);
    registerOrgan(g, rumen, 'iskembe', new THREE.Vector3(0.15, 0.42, 0.45));

    const reticulum = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), polyMat(0xe6945c));
    reticulum.position.set(-0.48, -0.02, 0.16);
    registerOrgan(g, reticulum, 'borkenek', new THREE.Vector3(-0.55, 0.05, 0.32));

    const omasum = new THREE.Mesh(new THREE.IcosahedronGeometry(0.30, 1), polyMat(0xe08952));
    omasum.position.set(-0.05, -0.32, 0.28);
    registerOrgan(g, omasum, 'kirkbayir', new THREE.Vector3(-0.08, -0.38, 0.42));

    const abomasum = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), polyMat(0xa85126));
    abomasum.scale.set(1.35, 0.72, 0.8);
    abomasum.position.set(0.45, -0.42, 0.22);
    registerOrgan(g, abomasum, 'sirden', new THREE.Vector3(0.48, -0.48, 0.35));

    const intCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.75, -0.35, 0),
        new THREE.Vector3(1.15, -0.15, 0.15),
        new THREE.Vector3(1.05, 0.25, -0.12),
        new THREE.Vector3(1.48, 0.22, 0)
    ]);
    registerOrgan(
        g,
        new THREE.Mesh(new THREE.TubeGeometry(intCurve, 18, 0.085, 6, false), polyMat(0xd97a48)),
        'bagirsak_inek',
        new THREE.Vector3(1.18, 0.05, 0.28)
    );

    g.rotation.y = 0.32;
    return g;
}

// =========================================================
// 3. GERÇEKÇİ ANATOMİK İNSAN 3D MODELİ
// =========================================================
function buildHumanModel() {
    const g = new THREE.Group();
    g.scale.setScalar(1.08);

    // Organik İnsan Gövdesi (Omuz, göğüs, bel kıvrımı ve kalça profili)
    const torsoPts = [
        [0.01, -1.15], // Kasık/alt karın
        [0.54, -0.95], // Kalça
        [0.44, -0.35], // Bel kıvrımı
        [0.58,  0.35], // Göğüs kafesi
        [0.68,  0.72], // Omuz genişliği
        [0.24,  0.88], // Boyun tabanı
        [0.01,  0.92]
    ].map(p => new THREE.Vector2(p[0], p[1]));

    const torsoGeo = new THREE.LatheGeometry(torsoPts, 14).toNonIndexed();
    torsoGeo.computeVertexNormals();
    const torso = new THREE.Mesh(torsoGeo, polyMat(0xd8a48f, 0.28, true));
    torso.scale.set(1.12, 1, 0.68);
    g.add(torso);

    // Boyun ve Anatomik Kafa
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.32, 8), polyMat(0xd8a48f, 0.28, true));
    neck.position.set(0, 1.02, 0);
    g.add(neck);

    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 2), polyMat(0xe6ccb2, 0.35, true));
    head.scale.set(0.86, 1.18, 0.96);
    head.position.set(0, 1.44, 0.03);
    g.add(head);

    // Kollar ve Üst Bacaklar (Anatomik bütünlük için)
    [-1, 1].forEach(side => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.10, 1.15, 7), polyMat(0xd8a48f, 0.22, true));
        arm.position.set(side * 0.82, 0.12, 0);
        arm.rotation.z = side * -0.14;
        g.add(arm);

        const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.75, 7), polyMat(0xd8a48f, 0.22, true));
        thigh.position.set(side * 0.28, -1.42, 0);
        g.add(thigh);
    });

    // --- İÇ ORGANLAR ---
    const esophagusCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.15, 0.18),
        new THREE.Vector3(0, 0.72, 0.18),
        new THREE.Vector3(0.06, 0.38, 0.16),
        new THREE.Vector3(0.22, 0.12, 0.14)
    ]);
    const esophagus = new THREE.Mesh(
        new THREE.TubeGeometry(esophagusCurve, 18, 0.048, 7, false),
        polyMat(0xe59a62)
    );
    registerOrgan(
        g,
        esophagus,
        'yemek_insan',
        new THREE.Vector3(0, 1.02, 0.18)
    );

    const liver = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), polyMat(0xa84925));
    liver.scale.set(1.12, 0.62, 0.66);
    liver.position.set(-0.20, 0.16, 0.12);
    registerOrgan(g, liver, 'karaciger_insan', new THREE.Vector3(-0.21, 0.22, 0.30));

    const stomach = new THREE.Mesh(new THREE.IcosahedronGeometry(0.30, 1), polyMat(0xe6945c));
    stomach.scale.set(1.08, 1.25, 0.82);
    stomach.position.set(0.22, 0.06, 0.05);
    registerOrgan(g, stomach, 'mide_insan', new THREE.Vector3(0.26, 0.12, 0.28));

    // İnsan ince bağırsağı: tek küre yerine çok kıvrımlı, uzun ve ince tüp görünümü
    const smallIntestineLoops = [
        [
            [0.22, -0.17, 0.14], [0.02, -0.24, 0.16], [-0.28, -0.20, 0.16],
            [-0.36, -0.32, 0.14], [-0.18, -0.42, 0.16], [0.16, -0.40, 0.16],
            [0.34, -0.30, 0.12]
        ],
        [
            [0.34, -0.30, 0.12], [0.38, -0.43, 0.14], [0.26, -0.52, 0.16],
            [-0.12, -0.50, 0.18], [-0.34, -0.56, 0.16], [-0.38, -0.68, 0.12],
            [-0.12, -0.72, 0.16]
        ],
        [
            [-0.12, -0.72, 0.16], [0.18, -0.70, 0.18], [0.38, -0.64, 0.16],
            [0.40, -0.78, 0.12], [0.20, -0.82, 0.16], [-0.16, -0.80, 0.18],
            [-0.32, -0.84, 0.14]
        ],
        [
            [-0.32, -0.84, 0.14], [-0.38, -0.76, 0.12], [-0.26, -0.64, 0.14],
            [-0.08, -0.58, 0.18], [0.14, -0.62, 0.20], [0.28, -0.52, 0.16]
        ],
        [
            [0.28, -0.52, 0.16], [0.12, -0.46, 0.20], [-0.12, -0.34, 0.18],
            [0.02, -0.28, 0.16], [0.18, -0.24, 0.14]
        ]
    ];

    smallIntestineLoops.forEach((points, loopIndex) => {
        const curve = new THREE.CatmullRomCurve3(
            points.map(point => new THREE.Vector3(...point)),
            false,
            'centripetal'
        );
        const tube = new THREE.Mesh(
            new THREE.TubeGeometry(curve, 28, 0.052, 7, false),
            polyMat(loopIndex % 2 === 0 ? 0xf0a875 : 0xe89262)
        );
        registerOrgan(
            g,
            tube,
            'ince_insan',
            new THREE.Vector3(0.04, -0.58 - loopIndex * 0.02, 0.24)
        );
    });

    // İnce bağırsağın kalın bağırsağa bitiş noktasını göstermek
    addHumanConnector(g, [
        [0.28, -0.52, 0.16],
        [0.32, -0.68, 0.14],
        [0.34, -0.82, 0.10]
    ], 0.052);

    const colonCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.34, -0.82, 0.05),
        new THREE.Vector3(0.34, -0.26, 0.05),
        new THREE.Vector3(-0.34, -0.26, 0.05),
        new THREE.Vector3(-0.34, -0.82, 0.05),
        new THREE.Vector3(0.05, -0.92, 0)
    ]);
    registerOrgan(
        g,
        new THREE.Mesh(new THREE.TubeGeometry(colonCurve, 22, 0.11, 7, false), polyMat(0xb3582b)),
        'kalin_insan',
        new THREE.Vector3(-0.46, -0.52, 0.22)
    );

    g.rotation.y = -0.22;
    return g;
}

// =========================================================
// 4. GERÇEKÇİ ANATOMİK KÖPEK 3D MODELİ
// =========================================================
function buildDogModel() {
    const g = new THREE.Group();

    // Organik Köpek Gövdesi (Derin göğüs kafesi ve ince karın beli)
    const dogProfile = [
        [0.01, -1.35], // Göğüs önü
        [0.68, -1.05], // Derin göğüs
        [0.86, -0.45], // Göğüs kafesi
        [0.62,  0.35], // İnce karın / bel
        [0.68,  0.95], // Kalça
        [0.45,  1.32], // Sağrı
        [0.01,  1.45]
    ];
    const torso = createOrganicBody(dogProfile, 14, polyMat(0xc9ada7, 0.25, true));
    torso.scale.set(1, 0.95, 0.76);
    torso.position.set(0.15, 0.05, 0);
    g.add(torso);

    // Boyun, Kafa ve Uzun Köpek Burnu
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 0.65, 8), polyMat(0xc9ada7, 0.28, true));
    neck.rotation.z = 0.85;
    neck.position.set(-1.18, 0.42, 0);
    g.add(neck);

    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), polyMat(0xd6ccc2, 0.45, true));
    head.position.set(-1.58, 0.68, 0);
    g.add(head);

    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.52, 6), polyMat(0xe3d5ca, 0.55, true));
    snout.rotation.z = Math.PI / 2;
    snout.position.set(-2.02, 0.60, 0);
    g.add(snout);

    const nose = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), polyMat(0x1f1d20));
    nose.position.set(-2.28, 0.65, 0);
    g.add(nose);

    // Dik Kulaklar, Gözler ve Bacaklar
    [-1, 1].forEach(side => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.42, 4), polyMat(0x9a8c98, 0.65, true));
        ear.position.set(-1.46, 1.12, side * 0.22);
        ear.rotation.z = -0.15;
        g.add(ear);

        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), polyMat(0x18181b));
        eye.position.set(-1.82, 0.76, side * 0.26);
        g.add(eye);

        [-0.75, 0.95].forEach(xPos => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.065, 1.12, 6), polyMat(0xb5a199, 0.34, true));
            leg.position.set(xPos, -0.92, side * 0.30);
            g.add(leg);

            const paw = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), polyMat(0x9a8c98, 0.6, true));
            paw.scale.set(1.4, 0.6, 1.0);
            paw.position.set(xPos - 0.04, -1.48, side * 0.30);
            g.add(paw);
        });
    });

    // Kavisli Kuyruk
    const tailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.52, 0.32, 0),
        new THREE.Vector3(1.88, 0.62, 0),
        new THREE.Vector3(2.05, 0.95, 0)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 10, 0.055, 5, false), polyMat(0xc9ada7, 0.5, true)));

    // --- İÇ ORGANLAR ---
    const esoCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.85, 0.52, 0),
        new THREE.Vector3(-1.15, 0.32, 0),
        new THREE.Vector3(-0.48, 0.08, 0)
    ]);
    registerOrgan(
        g,
        new THREE.Mesh(new THREE.TubeGeometry(esoCurve, 12, 0.075, 6, false), polyMat(0xd97a48)),
        'yemek_kopek',
        new THREE.Vector3(-1.12, 0.40, 0.18)
    );

    const stomach = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 1), polyMat(0xe6945c));
    stomach.scale.set(1.25, 0.95, 0.85);
    stomach.position.set(-0.22, 0.02, 0);
    registerOrgan(g, stomach, 'mide_kopek', new THREE.Vector3(-0.22, 0.22, 0.38));

    const intCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.25, -0.05, 0),
        new THREE.Vector3(0.55, -0.25, 0.12),
        new THREE.Vector3(0.75, 0.05, -0.10),
        new THREE.Vector3(0.95, -0.08, 0)
    ]);
    registerOrgan(
        g,
        new THREE.Mesh(new THREE.TubeGeometry(intCurve, 14, 0.085, 6, false), polyMat(0xf0a875)),
        'ince_kopek',
        new THREE.Vector3(0.62, -0.22, 0.24)
    );

    const colon = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.62, 6), polyMat(0x9e4b22));
    colon.rotation.z = Math.PI / 2;
    colon.position.set(1.25, -0.02, 0);
    registerOrgan(g, colon, 'kalin_kopek', new THREE.Vector3(1.25, 0.12, 0.20));

    g.rotation.y = 0.30;
    return g;
}

// --- SAHNE YÖNETİMİ VE ETİKET İZDÜŞÜMÜ ---
function load3DModel(speciesKey) {
    scene.remove(activeGroup);
    anchorObjects = [];
    clickableMeshes = [];
    labelsLayer.innerHTML = '';

    if (speciesKey === 'kus') activeGroup = buildBirdModel();
    else if (speciesKey === 'inek') activeGroup = buildCowModel();
    else if (speciesKey === 'insan') activeGroup = buildHumanModel();
    else if (speciesKey === 'kopek') activeGroup = buildDogModel();

    scene.add(activeGroup);

    const data = digestiveData[speciesKey];
    data.organs.forEach(org => {
        const pin = document.createElement('div');
        pin.className = 'organ-pin';
        pin.id = `pin-${org.id}`;
        pin.innerHTML = `<div class="pin-dot"></div><div class="pin-tag">${org.label}</div>`;
        pin.addEventListener('click', () => highlightOrgan(org.id));
        labelsLayer.appendChild(pin);
    });

    resetCamera();
}

function highlightOrgan(organId) {
    const data = digestiveData[currentSpecies];
    const organInfo = data.organs.find(o => o.id === organId);
    if (!organInfo) return;

    document.querySelectorAll('.organ-pin').forEach(el => el.classList.remove('active'));
    const activePin = document.getElementById(`pin-${organId}`);
    if (activePin) activePin.classList.add('active');

    anchorObjects.forEach(item => {
        if (item.mesh.material && item.mesh.material.emissive) {
            item.mesh.material.emissive.setHex(item.id === organId ? 0x662900 : 0x000000);
        }
    });

    document.getElementById('organTitle').textContent = organInfo.label;
    document.getElementById('organDesc').textContent = organInfo.desc;
}

// Doğrudan 3D organa tıklama algılama (Raycaster)
canvas.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener('pointerup', (e) => {
    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (dist > 6) return; // Sürükleme (döndürme) yapıldıysa tıklama sayma

    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.organId) {
        highlightOrgan(hits[0].object.userData.organId);
    }
});

function updateLabelsProjection() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const tempV = new THREE.Vector3();

    anchorObjects.forEach(item => {
        item.anchor.getWorldPosition(tempV);
        tempV.project(camera);

        const x = (tempV.x * 0.5 + 0.5) * width;
        const y = (tempV.y * -0.5 + 0.5) * height;

        const pinEl = document.getElementById(`pin-${item.id}`);
        if (pinEl) {
            pinEl.style.left = `${x}px`;
            pinEl.style.top = `${y}px`;
            pinEl.style.opacity = tempV.z > 1 ? '0' : '1';
        }
    });
}

function resetCamera() {
    camera.position.set(0, 0.35, 5.4);
    controls.target.set(0, 0, 0);
    controls.update();
}

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    updateLabelsProjection();
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    if (!stage.clientWidth || !stage.clientHeight) return;
    camera.aspect = stage.clientWidth / stage.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(stage.clientWidth, stage.clientHeight);
});

// --- SAYFA GEÇİŞLERİ ---
function selectSpecies(speciesKey) {
    currentSpecies = speciesKey;
    const data = digestiveData[speciesKey];

    document.getElementById('overviewSection').style.display = 'none';
    document.getElementById('detailSection').style.display = 'grid';
    document.body.classList.remove('overview-open');

    document.querySelectorAll('.species-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.species === speciesKey);
    });

    document.getElementById('categoryTag').textContent = data.category;
    document.getElementById('mainTitle').innerHTML = `${data.titleTop} <span>${data.titleBottom}</span>`;
    document.getElementById('modelBadge').textContent = data.badge;

    document.getElementById('cardsGrid').innerHTML = data.cards.map(card => `
        <div class="info-card">
            <span class="card-num">${card.num}</span>
            <h3>${card.title}</h3>
            <p>${card.desc}</p>
        </div>
    `).join('');

    document.getElementById('comparisonText').innerHTML = data.comparison;
    document.getElementById('organTitle').textContent = data.defaultOrgan.name;
    document.getElementById('organDesc').textContent = data.defaultOrgan.desc;

    camera.aspect = stage.clientWidth / stage.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    load3DModel(speciesKey);
}

document.querySelectorAll('.species-btn').forEach(btn => {
    btn.addEventListener('click', () => selectSpecies(btn.dataset.species));
});

document.querySelectorAll('.overview-card').forEach(card => {
    card.addEventListener('click', () => selectSpecies(card.dataset.target));
});

document.getElementById('btnOverview').addEventListener('click', () => {
    document.getElementById('detailSection').style.display = 'none';
    document.getElementById('overviewSection').style.display = 'grid';
    document.body.classList.add('overview-open');
    document.querySelectorAll('.species-btn').forEach(btn => btn.classList.remove('active'));
});

document.getElementById('btnResetCam').addEventListener('click', resetCamera);

// İlk açılışta Kuş (Maviş) 3D modelini başlat
selectSpecies('kus');