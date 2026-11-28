import * as THREE from "three"; // 繁體中文註解：匯入 three.js 0.160 模組。
const mount = document.getElementById("scene"); // 繁體中文註解：取得 3D 場景的畫面容器。
const scene = new THREE.Scene(); // 繁體中文註解：建立 three.js 場景。
scene.background = new THREE.Color(0xa8dbea); // 繁體中文註解：設定水面以外的春日天空。
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false }); // 繁體中文註解：建立平滑抗鋸齒的 WebGL 畫面。
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // 繁體中文註解：限制高解析螢幕的繪圖倍率。
renderer.shadowMap.enabled = true; // 繁體中文註解：啟用物件柔和陰影。
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // 繁體中文註解：使用柔和陰影取樣方式。
renderer.outputColorSpace = THREE.SRGBColorSpace; // 繁體中文註解：設定正確的 sRGB 色彩空間。
renderer.toneMapping = THREE.ACESFilmicToneMapping; // 繁體中文註解：讓光影色彩自然柔和。
renderer.toneMappingExposure = 1.12; // 繁體中文註解：微調整體場景曝光。
mount.appendChild(renderer.domElement); // 繁體中文註解：將 3D 畫面加入場景容器。
const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 100); // 繁體中文註解：建立正交攝影機以呈現斜俯視場景。
const cameraTarget = new THREE.Vector3(0, 0.2, 0); // 繁體中文註解：設定攝影機注視場景中心。
const cameraDistance = 28; // 繁體中文註解：設定攝影機與場景中心的距離。
const ambient = new THREE.HemisphereLight(0xe8f9ff, 0x7d9a83, 2.15); // 繁體中文註解：加入明亮的天空與地面環境光。
scene.add(ambient); // 繁體中文註解：將環境光加入場景。
const sun = new THREE.DirectionalLight(0xfff0ce, 3.1); // 繁體中文註解：建立帶暖色調的主光源。
sun.position.set(-9, 17, 11); // 繁體中文註解：設定主光源從場景左上方照射。
sun.castShadow = true; // 繁體中文註解：讓主光源投射陰影。
sun.shadow.mapSize.set(2048, 2048); // 繁體中文註解：設定陰影貼圖解析度。
sun.shadow.camera.left = -18; // 繁體中文註解：設定陰影範圍左界。
sun.shadow.camera.right = 18; // 繁體中文註解：設定陰影範圍右界。
sun.shadow.camera.top = 18; // 繁體中文註解：設定陰影範圍上界。
sun.shadow.camera.bottom = -18; // 繁體中文註解：設定陰影範圍下界。
sun.shadow.bias = -0.00025; // 繁體中文註解：降低陰影表面產生的瑕疵。
sun.shadow.radius = 5; // 繁體中文註解：加大陰影柔化半徑。
scene.add(sun); // 繁體中文註解：將主光源加入場景。
const waterMaterial = new THREE.MeshStandardMaterial({ color: 0x80cfe2, roughness: 0.35, metalness: 0.04 }); // 繁體中文註解：建立淡藍色霧面水面材質。
const water = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), waterMaterial); // 繁體中文註解：建立大面積水面。
water.rotation.x = -Math.PI / 2; // 繁體中文註解：將水面旋轉為水平。
water.position.y = -0.78; // 繁體中文註解：將水面放在浮島下方。
water.receiveShadow = true; // 繁體中文註解：讓水面接收環境陰影。
scene.add(water); // 繁體中文註解：將水面加入場景。
const stripeTexture = createStripeTexture(); // 繁體中文註解：製作平台側面的黃黑斜紋貼圖。
const materials = { // 繁體中文註解：集中建立場景重複使用的材質。
  platform: new THREE.MeshStandardMaterial({ color: 0x456b70, roughness: 0.86 }), // 繁體中文註解：設定平台深青色側面材質。
  deck: new THREE.MeshStandardMaterial({ color: 0xe9dfc5, roughness: 0.9 }), // 繁體中文註解：設定平台淺木色面材質。
  stripe: new THREE.MeshStandardMaterial({ map: stripeTexture, roughness: 0.82 }), // 繁體中文註解：設定平台黃黑警示條紋材質。
  bridge: new THREE.MeshStandardMaterial({ color: 0xcaa66d, roughness: 0.84 }), // 繁體中文註解：設定橋面暖木色材質。
  rail: new THREE.MeshStandardMaterial({ color: 0xffc928, roughness: 0.48 }), // 繁體中文註解：設定橋欄杆亮黃色材質。
  trunk: new THREE.MeshStandardMaterial({ color: 0x79563b, roughness: 1 }), // 繁體中文註解：設定樹幹深木色材質。
  leafA: new THREE.MeshStandardMaterial({ color: 0x4f9473, roughness: 1, flatShading: true }), // 繁體中文註解：設定樹冠主色低多邊形材質。
  leafB: new THREE.MeshStandardMaterial({ color: 0x76ad78, roughness: 1, flatShading: true }), // 繁體中文註解：設定樹冠亮色低多邊形材質。
  bench: new THREE.MeshStandardMaterial({ color: 0xb77b4d, roughness: 0.86 }), // 繁體中文註解：設定長椅木質材質。
  metal: new THREE.MeshStandardMaterial({ color: 0x4c6670, roughness: 0.56, metalness: 0.28 }), // 繁體中文註解：設定長椅與路燈金屬材質。
  lamp: new THREE.MeshStandardMaterial({ color: 0xffe6a3, emissive: 0xffd66c, emissiveIntensity: 0.5, roughness: 0.45 }), // 繁體中文註解：設定路燈暖黃色燈罩材質。
  road: new THREE.MeshStandardMaterial({ color: 0x879596, roughness: 0.95 }) // 繁體中文註解：設定放射狀城市道路的石板色。
}; // 繁體中文註解：結束共用材質定義。
const featureGroups = { trees: [], benches: [], lamps: [] }; // 繁體中文註解：保存可由介面切換顯示的場景物件群組。
const platformSizes = [17, 9, 9, 9, 9]; // 繁體中文註解：擴大中央城市核心，外圍保留四座探索區域。
const playerRadius = 0.23; // 繁體中文註解：設定角色在平台上的碰撞半徑。
const walkableSurfaces = []; // 繁體中文註解：保存平台與橋面的行走範圍。
const obstacles = []; // 繁體中文註解：保存樹木、長椅與路燈的碰撞範圍。
const bridges = []; // 繁體中文註解：保存連接平台的橋梁路徑資料。
const walkers = []; // 繁體中文註解：保存沿著各座島嶼步道散步的公仔。
const raycaster = new THREE.Raycaster(); // 繁體中文註解：建立滑鼠點擊地面的射線偵測器。
const pointerNdc = new THREE.Vector2(); // 繁體中文註解：保存滑鼠在攝影機正規化座標中的位置。
const keysDown = new Set(); // 繁體中文註解：保存目前按下的方向鍵狀態。
const platformPositions = [ // 繁體中文註解：以中央城市為核心，將四座探索區域排列成放射狀。
  [0, 0], // 繁體中文註解：設定放射城市的中心平台。
  [-14.5, 0], // 繁體中文註解：設定西側林間公園位置。
  [14.5, 0], // 繁體中文註解：設定東側住宅新城位置。
  [0, -14.5], // 繁體中文註解：設定北側科技綠城位置。
  [0, 14.5] // 繁體中文註解：設定南側鄉村田園位置。
]; // 繁體中文註解：結束平台位置列表。
const treeLayouts = [ // 繁體中文註解：依五座島嶼主題設定樹木配置。
  [], // 繁體中文註解：中央城市保留放射道路與街廓空間。
  [[-3.3, -3.2], [3.3, 3.2]], // 繁體中文註解：在西側公園配置林蔭樹木。
  [], // 繁體中文註解：東側住宅區保留完整街廓步道。
  [[-3.2, -3.2], [3.2, 3.2]], // 繁體中文註解：在科技城平台配置景觀樹。
  [[-3.2, -3.2], [-3.2, 3.2], [3.2, -3.2], [3.2, 3.2]] // 繁體中文註解：在鄉村平台配置田園樹木並保留中央步道。
]; // 繁體中文註解：結束各島嶼樹木配置。
const benchLayouts = [[0, 2.3], [0, 2.3], [2.5, 2.5], [-2.5, 2.5], [0, 2.3]]; // 繁體中文註解：將長椅安排在不阻擋各島中央橋接步道的位置。
const buildingLayouts = [ // 繁體中文註解：依五座平台主題設定不同建築群。
  [[5.98, -2.48, 1.55, 3.4, 1.55, 0xd7e8e8], [2.48, -5.98, 1.65, 4.1, 1.65, 0xb9d3dd], [-2.48, -5.98, 1.55, 3.2, 1.55, 0xe7d5bc], [-5.98, -2.48, 1.65, 4.6, 1.65, 0xc3dce2], [-5.98, 2.48, 1.55, 3.5, 1.55, 0xd8c6b5], [-2.48, 5.98, 1.65, 3.6, 1.65, 0xc3dce2], [2.48, 5.98, 1.55, 4.2, 1.55, 0xc7d8db], [5.98, 2.48, 1.65, 3.8, 1.65, 0xe7d8c6]], // 繁體中文註解：沿中央圓環街廓配置八座不同高度的城市建築。
  [], // 繁體中文註解：西側公園保留大片綠地。
  [[-3, -2.9, 1.65, 2.8, 1.6, 0xd7e8e8], [0, -3, 1.8, 3.8, 1.7, 0xb9d3dd], [3, -2.8, 1.65, 2.5, 1.6, 0xe7d5bc], [-3, 3, 1.7, 3.3, 1.7, 0xc3dce2], [3, 3, 1.8, 3.6, 1.7, 0xd8c6b5]], // 繁體中文註解：東側住宅區配置公寓街廓。
  [[-3.1, -3, 1.8, 4.2, 1.8, 0xc3d9e3], [0, -3, 1.7, 3.1, 1.8, 0xe7d8c6], [3, -3, 1.8, 4.7, 1.7, 0xc7d8db], [-3, 3, 1.7, 3.5, 1.7, 0xd5e1e4]], // 繁體中文註解：北側科技城配置高塔與發光窗格。
  [[-3.1, -3, 1.8, 3.6, 1.8, 0x94d8d1], [0, 3, 1.8, 5, 1.8, 0x779ebd], [3.1, -3, 1.8, 3.9, 1.8, 0x9bd5ed], [3.1, 3, 1.8, 3.4, 1.8, 0xa2dfd7]], // 繁體中文註解：科技城高塔避開橋頭並配置發光窗格。
  [[-3, -3, 2.15, 1.7, 2, 0xe7d0a6], [3, -3, 2, 1.8, 2, 0xd6b988], [3, 3, 2.2, 1.55, 2.1, 0xe9d5af]] // 繁體中文註解：鄉村平台配置低矮農舍與田園房屋。
]; // 繁體中文註解：結束各島嶼建築配置。
for (const [index, position] of platformPositions.entries()) { // 繁體中文註解：依序建立平台與平台上的休憩設施。
  const platform = createPlatform(position[0], position[1], index, platformSizes[index]); // 繁體中文註解：依各島面積建立帶有警示斜紋的平台。
  scene.add(platform); // 繁體中文註解：將平台加入場景。
  const trees = new THREE.Group(); // 繁體中文註解：建立目前平台的樹木群組。
  const benches = new THREE.Group(); // 繁體中文註解：建立目前平台的長椅群組。
  const lamps = new THREE.Group(); // 繁體中文註解：建立目前平台的路燈群組。
  const treeScale = index === 1 ? 0.92 : index === 4 ? 0.78 : 0.62; // 繁體中文註解：依各島主題調整樹木尺寸。
  for (const [treeX, treeZ] of treeLayouts[index]) { trees.add(createTree(treeX, treeZ, treeScale)); obstacles.push({ x: position[0] + treeX, z: position[1] + treeZ, radius: 0.6 * treeScale + 0.13 }); } // 繁體中文註解：依島嶼主題建立樹木並設定安全避讓半徑。
  benches.add(createBench(benchLayouts[index][0], benchLayouts[index][1])); // 繁體中文註解：在每座島嶼的休憩角落放置長椅。
  lamps.add(createLamp(2.25, -2.25)); // 繁體中文註解：在每座島嶼的步道邊放置路燈。
  obstacles.push({ x: position[0] + benchLayouts[index][0], z: position[1] + benchLayouts[index][1], radius: 0.66 }); // 繁體中文註解：設定長椅周圍的角色避讓範圍。
  obstacles.push({ x: position[0] + 2.25, z: position[1] - 2.25, radius: 0.34 }); // 繁體中文註解：設定路燈周圍的角色避讓範圍。
  const buildings = new THREE.Group(); // 繁體中文註解：建立符合目前島嶼主題的建築群組。
  for (const building of buildingLayouts[index]) { buildings.add(createBuilding(...building, index === 3)); obstacles.push({ x: position[0] + building[0], z: position[1] + building[1], radius: Math.hypot(building[2], building[4]) / 2 + 0.28 }); } // 繁體中文註解：逐一建立公寓、科技塔或農舍並加入建築碰撞。
  platform.add(trees, benches, lamps, buildings); // 繁體中文註解：將島嶼植栽、設施與特色建築加入平台。
  if (index === 0) platform.add(createRadialCity()); // 繁體中文註解：在中央平台鋪設環形道路與四向放射街道。
  featureGroups.trees.push(trees); // 繁體中文註解：保存樹木群組以供介面切換。
  featureGroups.benches.push(benches); // 繁體中文註解：保存長椅群組以供介面切換。
  featureGroups.lamps.push(lamps); // 繁體中文註解：保存路燈群組以供介面切換。
  addIslandWalkers(index, position); // 繁體中文註解：在各座浮島加入沿步道散步的公仔。
} // 繁體中文註解：結束平台與設施建立迴圈。
const bridgeConnections = [[0, 1], [0, 2], [0, 3], [0, 4]]; // 繁體中文註解：以四座橋梁將外圍區域連回城市中心。
for (const [index, [from, to]] of bridgeConnections.entries()) { // 繁體中文註解：依放射狀連接關係建立平台橋梁。
 const start = platformPositions[from]; // 繁體中文註解：取得橋梁起點平台座標。
 const end = platformPositions[to]; // 繁體中文註解：取得橋梁終點平台座標。
 const bridge = createBridge(start, end, index, platformSizes[from], platformSizes[to]); // 繁體中文註解：建立連接中心與外圍的橋梁。
  scene.add(bridge); // 繁體中文註解：將橋梁加入場景。
 bridges.push({ x: bridge.position.x, z: bridge.position.z, yaw: Math.atan2(end[0] - start[0], end[1] - start[1]), length: Math.hypot(end[0] - start[0], end[1] - start[1]) - (platformSizes[from] + platformSizes[to]) / 2 + 0.28, from, to }); // 繁體中文註解：保存橋面方向與相連的平台索引。
} // 繁體中文註解：結束橋梁建立迴圈。
addWaterRipples(); // 繁體中文註解：加入簡潔的水面波紋裝飾。
let character = makeChibi({ shirtColor: 0x5d9de2, hairColor: 0x49352f, hairStyle: "short", accessory: "none" }); // 繁體中文註解：建立等待玩家設定造型的預設公仔。
character.position.set(platformPositions[0][0], 0.37, platformPositions[0][1]); // 繁體中文註解：將公仔放在第一座平台的起點。
scene.add(character); // 繁體中文註解：將公仔加入浮島場景。
const stamps = createStampPoints(); // 繁體中文註解：建立五個地圖集章點與說明資訊。
const collectedStamps = new Set(); // 繁體中文註解：保存已經完成的集章編號。
let activeDescription = "點選地圖上的白色地點標籤，開始浮島集章散步。"; // 繁體中文註解：設定集章前的操作提示。
let playerName = "旅人"; // 繁體中文註解：保存玩家選擇的角色名稱。
let route = []; // 繁體中文註解：保存公仔目前的自動行走路徑。
let elapsedWalkTime = 0; // 繁體中文註解：保存場景行走與散步動畫的累積時間。
window.makeChibi = makeChibi; // 繁體中文註解：讓其他程式也能呼叫公仔建立函式。
window.parkGame = { update: updateGame, handleClick: handleGameClick, drawHUD: drawGameHUD, stamps, collectedStamps, customizeCharacter, setEnvironment }; // 繁體中文註解：提供介面使用的角色與環境設定函式。
document.getElementById("season-select").addEventListener("change", (event) => {
  setEnvironment(event.target.value, window.sceneControls.timeOfDay);
});
for (const button of document.querySelectorAll("[data-time]")) {
  button.addEventListener("click", () => {
    for (const option of document.querySelectorAll("[data-time]")) option.setAttribute("aria-pressed", String(option === button));
    setEnvironment(window.sceneControls.season, button.dataset.time);
  });
}
document.getElementById("character-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  customizeCharacter({
    name: form.querySelector("#character-name").value.trim() || "旅人",
    hairStyle: form.querySelector("#hair-style").value,
    accessory: form.querySelector("#accessory").value,
    hairColor: form.querySelector("#hair-color").value,
    shirtColor: form.querySelector("#shirt-color").value
  });
  document.getElementById("character-setup").hidden = true;
});
setEnvironment(window.sceneControls.season, window.sceneControls.timeOfDay);
window.addEventListener("keydown", (event) => { if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) { keysDown.add(event.key); event.preventDefault(); } }); // 繁體中文註解：記錄方向鍵並避免瀏覽器捲動頁面。
window.addEventListener("keyup", (event) => { keysDown.delete(event.key); }); // 繁體中文註解：清除已放開的方向鍵狀態。
function customizeCharacter(options) {
  const allowedHairStyles = ["short", "long", "ponytail"];
  const allowedAccessories = ["none", "headband", "glasses", "backpack", "helmet"];
  if (!allowedHairStyles.includes(options.hairStyle) || !allowedAccessories.includes(options.accessory)) throw new RangeError("無效的角色造型設定");
  const previousPosition = character.position.clone();
  const previousRotation = character.rotation.y;
  scene.remove(character);
  character = makeChibi({
    shirtColor: Number.parseInt(options.shirtColor.slice(1), 16),
    hairColor: Number.parseInt(options.hairColor.slice(1), 16),
    hairStyle: options.hairStyle,
    accessory: options.accessory
  });
  character.position.copy(previousPosition);
  character.rotation.y = previousRotation;
  scene.add(character);
  playerName = options.name;
  document.getElementById("player-name-label").textContent = playerName;
  route = [];
}
function setEnvironment(season, timeOfDay) {
  const palettes = {
    spring: { sky: 0xa8dbea, water: 0x80cfe2, leafA: 0x4f9473, leafB: 0x76ad78, deck: 0xe9dfc5, road: 0x879596 },
    summer: { sky: 0x91d5e8, water: 0x63bfd1, leafA: 0x338653, leafB: 0x58a95d, deck: 0xe6dfc2, road: 0x828f8e },
    autumn: { sky: 0xe7c7a6, water: 0x91b6b5, leafA: 0xb56b38, leafB: 0xdd9a45, deck: 0xd8c29a, road: 0x918b7d },
    winter: { sky: 0xc8d8e6, water: 0xa9c5cf, leafA: 0x9cae9c, leafB: 0xc2cec3, deck: 0xe7e8e4, road: 0x9aa7ad }
  };
  const palette = palettes[season];
  if (!palette || !["day", "night"].includes(timeOfDay)) throw new RangeError("無效的季節或時段設定");
  const isNight = timeOfDay === "night";
  window.sceneControls.season = season;
  window.sceneControls.timeOfDay = timeOfDay;
  scene.background.setHex(isNight ? 0x172b48 : palette.sky);
  waterMaterial.color.setHex(isNight ? 0x203b55 : palette.water);
  materials.leafA.color.setHex(palette.leafA);
  materials.leafB.color.setHex(palette.leafB);
  materials.deck.color.setHex(palette.deck);
  materials.road.color.setHex(isNight ? 0x384651 : palette.road);
  materials.lamp.emissiveIntensity = isNight ? 2.8 : 0.5;
  ambient.color.setHex(isNight ? 0x7185bb : 0xe8f9ff);
  ambient.intensity = isNight ? 0.85 : 2.15;
  sun.color.setHex(isNight ? 0x8ba9e8 : 0xfff0ce);
  sun.intensity = isNight ? 0.5 : 3.1;
}
function createRadialCity() { // 繁體中文註解：以中央環形街區和四條放射大道建立城市骨架。
  const roads = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.65, 0.48, 8, 64), materials.road);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.39;
  roads.add(ring);
  const northSouth = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.035, 16.8), materials.road);
  northSouth.position.y = 0.39;
  roads.add(northSouth);
  const eastWest = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.035, 1.3), materials.road);
  eastWest.position.y = 0.39;
  roads.add(eastWest);
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(1.15, 24), new THREE.MeshStandardMaterial({ color: 0xcbbd9e, roughness: 0.9 }));
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.y = 0.405;
  roads.add(plaza);
  return roads;
} // 繁體中文註解：結束放射狀城市道路建立函式。
function createBuilding(x, z, width, height, depth, color, tech = false) { // 繁體中文註解：以方塊、窗戶與屋頂建立公寓、科技塔或鄉村房屋。
  const building = new THREE.Group(); // 繁體中文註解：建立單棟建築的物件群組。
  building.position.set(x, 0, z); // 繁體中文註解：將建築放在平台上的指定位置。
  const wallMaterial = new THREE.MeshStandardMaterial({ color, roughness: 0.83 }); // 繁體中文註解：依主題顏色建立建築外牆材質。
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), wallMaterial); // 繁體中文註解：以方塊建立建築主體。
  body.position.y = 0.37 + height / 2; // 繁體中文註解：將建築底部放在平台表面。
  body.castShadow = true; // 繁體中文註解：讓建築投射柔和陰影。
  body.receiveShadow = true; // 繁體中文註解：讓建築外牆接收陰影。
  building.add(body); // 繁體中文註解：將建築主體加入建築群組。
  const roofColor = tech ? 0x54d8cb : height < 2.1 ? 0x9e6246 : 0xe9e0ca; // 繁體中文註解：依科技塔、農舍或城市住宅設定屋頂顏色。
  const roofMaterial = new THREE.MeshStandardMaterial({ color: roofColor, emissive: tech ? 0x1a665f : 0x000000, emissiveIntensity: tech ? 0.55 : 0, roughness: 0.72 }); // 繁體中文註解：建立一般屋頂或微微發光的科技屋頂材質。
  if (height < 2.1) { // 繁體中文註解：為低矮鄉村住宅製作斜頂屋簷。
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(width, depth) * 0.78, 0.68, 4), roofMaterial); // 繁體中文註解：以四面錐體形成簡潔的低多邊形屋頂。
    roof.position.y = 0.37 + height + 0.31; // 繁體中文註解：將斜頂放在農舍牆體上方。
    roof.rotation.y = Math.PI / 4; // 繁體中文註解：旋轉斜頂使屋簷沿著房屋四邊延伸。
    roof.castShadow = true; // 繁體中文註解：讓屋頂投射柔和陰影。
    building.add(roof); // 繁體中文註解：將斜屋頂加入建築群組。
  } else { // 繁體中文註解：為城市住宅與科技塔製作平屋頂。
    const roof = new THREE.Mesh(new THREE.BoxGeometry(width + 0.14, 0.16, depth + 0.14), roofMaterial); // 繁體中文註解：以薄方塊建立略微外挑的平屋頂。
    roof.position.y = 0.37 + height + 0.08; // 繁體中文註解：將平屋頂安置在建築頂端。
    roof.castShadow = true; // 繁體中文註解：讓平屋頂投射柔和陰影。
    building.add(roof); // 繁體中文註解：將平屋頂加入建築群組。
  } // 繁體中文註解：結束依建築高度選擇屋頂造型。
  const windowMaterial = new THREE.MeshStandardMaterial({ color: tech ? 0x9ffff0 : 0x85bdd0, emissive: tech ? 0x45d8c6 : 0x000000, emissiveIntensity: tech ? 0.85 : 0.1, roughness: 0.36, metalness: 0.12 }); // 繁體中文註解：建立城市窗戶或科技城發光窗格材質。
  const floors = Math.max(1, Math.floor(height / 0.78)); // 繁體中文註解：依照樓高計算窗戶樓層數。
  for (let floor = 0; floor < floors; floor += 1) { // 繁體中文註解：逐層為建築外牆增加窗戶。
    const windowY = 0.37 + 0.46 + floor * (height / floors); // 繁體中文註解：計算每層窗戶的垂直位置。
    for (const column of [-1, 1]) { // 繁體中文註解：在建築正面兩側排列窗戶。
      const frontWindow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.29, 0.045), windowMaterial); // 繁體中文註解：建立正面方形窗戶。
      frontWindow.position.set(column * width * 0.24, windowY, depth / 2 + 0.025); // 繁體中文註解：將正面窗戶固定於外牆。
      building.add(frontWindow); // 繁體中文註解：將正面窗戶加入建築。
      const sideWindow = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.29, 0.28), windowMaterial); // 繁體中文註解：建立側面方形窗戶。
      sideWindow.position.set(width / 2 + 0.025, windowY, column * depth * 0.24); // 繁體中文註解：將側面窗戶固定於外牆。
      building.add(sideWindow); // 繁體中文註解：將側面窗戶加入建築。
    } // 繁體中文註解：結束單層建築窗戶排列。
  } // 繁體中文註解：結束建築樓層窗戶建立。
  if (tech) { // 繁體中文註解：為科技城建築增加高塔天線。
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.07, 0.85, 6), materials.rail); // 繁體中文註解：以細圓柱建立科技塔的黃色天線。
    antenna.position.set(0, 0.37 + height + 0.54, 0); // 繁體中文註解：將天線垂直放在科技塔屋頂。
    antenna.castShadow = true; // 繁體中文註解：讓天線投射柔和陰影。
    building.add(antenna); // 繁體中文註解：將科技天線加入建築。
  } // 繁體中文註解：結束科技城天線建立。
  return building; // 繁體中文註解：回傳完成的主題建築。
} // 繁體中文註解：結束主題建築建立函式。
function addIslandWalkers(index, position) { // 繁體中文註解：在各座島嶼加入沿步道散步的公仔。
  const shirts = [0xe8a95b, 0xd98273, 0x7d9de0, 0x69c5bc, 0x8cad64]; // 繁體中文註解：為五座島上的散步公仔設定不同上衣顏色。
  const lanes = index === 0 ? [[0, -2.2], [0, 0], [0, 2.2], [0, 4.4]] : [[-1.6, 0.8], [-0.5, 1.9], [0.8, -0.8], [1.8, 1.4]]; // 繁體中文註解：中央居民沿放射街道散步，外島居民分散於各自步道。
  for (const [walkerIndex, [offsetX, offsetZ]] of lanes.entries()) { // 繁體中文註解：在每座島嶼配置多位不同造型的散步公仔。
    const walker = makeChibi({ shirtColor: shirts[(index + walkerIndex) % shirts.length], hairColor: (index + walkerIndex) % 2 === 0 ? 0x49352f : 0x302a37, accessory: walkerIndex === 3 ? (index === 3 ? "helmet" : "backpack") : "none" }); // 繁體中文註解：建立符合島嶼風格的散步公仔。
    walker.position.set(position[0] + offsetX - 0.6, 0.37, position[1] + offsetZ); // 繁體中文註解：將公仔放在安全步道上。
    walker.userData.patrol = { centerX: position[0] + offsetX, centerZ: position[1] + offsetZ, amplitude: index === 0 ? 1.6 : 1.2, speed: 1.05 + walkerIndex * 0.08, phase: index * 1.35 + walkerIndex }; // 繁體中文註解：設定公仔較快的往返散步速度與不同起始相位。
    walkers.push(walker); // 繁體中文註解：保存散步公仔以便主迴圈更新位置。
    scene.add(walker); // 繁體中文註解：將散步公仔加入島嶼場景。
  } // 繁體中文註解：結束單座島嶼的散步公仔配置。
} // 繁體中文註解：結束島嶼散步公仔建立函式。
function makeChibi({ shirtColor = 0x5d9de2, hairColor = 0x49352f, helmet = false, backpack = false, hairStyle = "short", accessory = "none" } = {}) { // 繁體中文註解：建立可自訂髮型、髮色與配件的 Q 版公仔。
  const chibi = new THREE.Group(); // 繁體中文註解：建立公仔根群組供定位與轉向。
  const skin = new THREE.MeshStandardMaterial({ color: 0xffd5b5, roughness: 0.82 }); // 繁體中文註解：建立柔和膚色材質。
  const shirt = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.78 }); // 繁體中文註解：依參數設定公仔上衣顏色。
  const hairMaterial = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.9 }); // 繁體中文註解：依參數設定公仔頭髮顏色。
  const dark = new THREE.MeshStandardMaterial({ color: 0x263542, roughness: 0.7 }); // 繁體中文註解：建立鞋子與眼睛的深色材質。
  const helmetMaterial = new THREE.MeshStandardMaterial({ color: 0xffbd36, roughness: 0.64 }); // 繁體中文註解：建立醒目的安全帽黃色材質。
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 0.48, 4, 8), shirt); // 繁體中文註解：以膠囊形狀製作公仔上身。
  torso.position.y = 1.06; // 繁體中文註解：將上身安置於角色腰部上方。
  torso.castShadow = true; // 繁體中文註解：讓上身投射柔和陰影。
  chibi.add(torso); // 繁體中文註解：將上身加入公仔群組。
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), skin); // 繁體中文註解：以圓球製作比例較大的公仔頭部。
  head.position.y = 2.03; // 繁體中文註解：將頭部置於身體上方以呈現約一比一點五頭身比例。
  head.castShadow = true; // 繁體中文註解：讓頭部投射柔和陰影。
  chibi.add(head); // 繁體中文註解：將頭部加入公仔群組。
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.515, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMaterial); // 繁體中文註解：以半球幾何製作低多邊形髮帽。
  hair.position.y = 2.08; // 繁體中文註解：將頭髮覆蓋在頭頂。
  hair.castShadow = true; // 繁體中文註解：讓頭髮投射柔和陰影。
  const hairGroup = new THREE.Group();
  hairGroup.add(hair);
  chibi.add(hairGroup);
  if (hairStyle === "long") { // 繁體中文註解：為長髮造型增加臉頰兩側的髮束。
    for (const side of [-1, 1]) {
      const lock = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 7), hairMaterial);
      lock.position.set(side * 0.39, 1.78, -0.02);
      lock.scale.set(0.78, 1.5, 0.8);
      hairGroup.add(lock);
    }
  } else if (hairStyle === "ponytail") { // 繁體中文註解：為馬尾造型在後腦增加束起的髮束。
    const ponytail = new THREE.Mesh(new THREE.SphereGeometry(0.29, 10, 7), hairMaterial);
    ponytail.position.set(0, 1.7, -0.43);
    ponytail.scale.set(0.82, 1.5, 0.9);
    hairGroup.add(ponytail);
  } // 繁體中文註解：結束髮型細節建立。
  for (const side of [-1, 1]) { // 繁體中文註解：在臉部兩側建立一對小圓眼睛。
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.047, 8, 6), dark); // 繁體中文註解：建立簡潔的深色圓眼睛。
    eye.position.set(side * 0.17, 2.02, 0.451); // 繁體中文註解：將眼睛放在臉部朝前的位置。
    eye.castShadow = true; // 繁體中文註解：讓眼睛保留自然立體感。
    chibi.add(eye); // 繁體中文註解：將眼睛加入公仔群組。
  } // 繁體中文註解：結束眼睛建立迴圈。
  const hips = new THREE.Mesh(new THREE.CapsuleGeometry(0.255, 0.2, 3, 7), shirt); // 繁體中文註解：以短膠囊連接上身與雙腿。
  hips.position.y = 0.68; // 繁體中文註解：將腰部放在身體下方。
  hips.castShadow = true; // 繁體中文註解：讓腰部投射柔和陰影。
  chibi.add(hips); // 繁體中文註解：將腰部加入公仔群組。
  const armPivots = []; // 繁體中文註解：保存手臂關節以供步行動畫擺動。
  const legPivots = []; // 繁體中文註解：保存腿部關節以供步行動畫擺動。
  for (const side of [-1, 1]) { // 繁體中文註解：在身體左右兩側建立手臂關節。
    const armPivot = new THREE.Group(); // 繁體中文註解：建立可前後擺動的肩膀關節群組。
    armPivot.position.set(side * 0.42, 1.39, 0); // 繁體中文註解：將肩膀定位在上身兩側。
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.135, 0.43, 3, 7), shirt); // 繁體中文註解：以膠囊製作手臂。
    arm.position.y = -0.34; // 繁體中文註解：將手臂垂掛在肩膀關節下方。
    arm.rotation.z = -side * 0.11; // 繁體中文註解：讓雙臂自然向外張開。
    arm.castShadow = true; // 繁體中文註解：讓手臂投射柔和陰影。
    armPivot.add(arm); // 繁體中文註解：將手臂掛在肩膀關節群組上。
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), skin); // 繁體中文註解：以小球製作手掌。
    hand.position.y = -0.68; // 繁體中文註解：將手掌接在手臂末端。
    armPivot.add(hand); // 繁體中文註解：將手掌加入肩膀關節群組。
    chibi.add(armPivot); // 繁體中文註解：將可擺動手臂掛到公仔身體。
    armPivots.push(armPivot); // 繁體中文註解：保存手臂關節供 animateWalk 使用。
    const legPivot = new THREE.Group(); // 繁體中文註解：建立可前後擺動的髖部關節群組。
    legPivot.position.set(side * 0.19, 0.64, 0); // 繁體中文註解：將腿部關節放在身體下緣。
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.39, 3, 7), shirt); // 繁體中文註解：以膠囊製作短小腿部。
    leg.position.y = -0.31; // 繁體中文註解：將腿部垂掛在髖部關節下方。
    leg.castShadow = true; // 繁體中文註解：讓腿部投射柔和陰影。
    legPivot.add(leg); // 繁體中文註解：將腿部掛在髖部關節群組上。
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), dark); // 繁體中文註解：以圓球製作小巧深色鞋子。
    shoe.scale.set(1, 0.62, 1.28); // 繁體中文註解：讓鞋子呈現前後延伸的形狀。
    shoe.position.set(0, -0.61, 0.07); // 繁體中文註解：將鞋子放在腿部最下方。
    legPivot.add(shoe); // 繁體中文註解：將鞋子加入髖部關節群組。
    chibi.add(legPivot); // 繁體中文註解：將可擺動腿部掛到公仔身體。
    legPivots.push(legPivot); // 繁體中文註解：保存腿部關節供 animateWalk 使用。
  } // 繁體中文註解：結束手臂與腿部關節建立迴圈。
  const selectedAccessory = helmet ? "helmet" : backpack ? "backpack" : accessory; // 繁體中文註解：保留舊式角色參數並統一配件選項。
  if (selectedAccessory === "helmet") { // 繁體中文註解：依照設定決定是否替公仔戴上安全帽。
    hairGroup.visible = false; // 繁體中文註解：戴安全帽時隱藏髮型避免穿模。
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), helmetMaterial); // 繁體中文註解：以半球建立低多邊形安全帽帽殼。
    dome.position.y = 2.39; // 繁體中文註解：將帽殼放在頭頂。
    dome.castShadow = true; // 繁體中文註解：讓安全帽投射陰影。
    chibi.add(dome); // 繁體中文註解：將安全帽帽殼加入公仔。
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.57, 0.57, 0.075, 12), helmetMaterial); // 繁體中文註解：以扁圓柱建立安全帽帽沿。
    brim.position.set(0, 2.38, 0.025); // 繁體中文註解：將帽沿置於帽殼底部。
    brim.castShadow = true; // 繁體中文註解：讓帽沿投射柔和陰影。
    chibi.add(brim); // 繁體中文註解：將帽沿加入公仔。
  } // 繁體中文註解：結束安全帽建立判斷。
  if (selectedAccessory === "headband") { // 繁體中文註解：在頭頂加入彩色髮帶配件。
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.065, 8, 24), new THREE.MeshStandardMaterial({ color: 0xef8b78, roughness: 0.68 }));
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 2.22, 0);
    chibi.add(band);
  } else if (selectedAccessory === "glasses") { // 繁體中文註解：在臉部加入一副圓框眼鏡。
    const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x33434b, roughness: 0.5, metalness: 0.2 });
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.025, 6, 16), frameMaterial);
      lens.position.set(side * 0.16, 2.02, 0.475);
      chibi.add(lens);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.035, 0.035), frameMaterial);
    bridge.position.set(0, 2.02, 0.475);
    chibi.add(bridge);
  } else if (selectedAccessory === "backpack") { // 繁體中文註解：依照設定決定是否替公仔背上背包。
    const packMaterial = new THREE.MeshStandardMaterial({ color: 0xe87748, roughness: 0.8 }); // 繁體中文註解：建立橘色背包材質。
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.58, 0.26), packMaterial); // 繁體中文註解：以圓角感方盒製作背包本體。
    pack.position.set(0, 1.15, -0.46); // 繁體中文註解：將背包固定在公仔背後。
    pack.castShadow = true; // 繁體中文註解：讓背包投射柔和陰影。
    chibi.add(pack); // 繁體中文註解：將背包加入公仔群組。
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.035), new THREE.MeshStandardMaterial({ color: 0xf3b65b, roughness: 0.8 })); // 繁體中文註解：建立背包正面的小口袋。
    pocket.position.set(0, 1.04, -0.315); // 繁體中文註解：將口袋放在背包外側表面。
    chibi.add(pocket); // 繁體中文註解：將背包口袋加入公仔。
  } // 繁體中文註解：結束背包建立判斷。
  chibi.userData.walkLimbs = { armPivots, legPivots }; // 繁體中文註解：將四肢關節保存於公仔以供動畫函式讀取。
  chibi.traverse((part) => { if (part.isMesh) { part.castShadow = true; part.receiveShadow = true; } }); // 繁體中文註解：讓公仔各個零件都能投射並接收陰影。
  return chibi; // 繁體中文註解：回傳完成的自訂 Q 版公仔。
} // 繁體中文註解：結束 makeChibi 公仔建立函式。
function animateWalk(chibi, time, walking = true) { // 繁體中文註解：使用正弦波驅動公仔手腳的前後步行擺動。
  const limbs = chibi.userData.walkLimbs; // 繁體中文註解：讀取公仔保存的四肢關節群組。
  const swing = walking ? Math.sin(time * 8.5) * 0.52 : 0; // 繁體中文註解：計算平滑交替的正弦步伐角度。
  limbs.armPivots[0].rotation.x = swing; // 繁體中文註解：讓左臂隨步伐前後擺動。
  limbs.armPivots[1].rotation.x = -swing; // 繁體中文註解：讓右臂與左臂反向擺動。
  limbs.legPivots[0].rotation.x = -swing; // 繁體中文註解：讓左腿與同側手臂反向擺動。
  limbs.legPivots[1].rotation.x = swing; // 繁體中文註解：讓右腿與同側手臂反向擺動。
} // 繁體中文註解：結束公仔步行動畫函式。
window.animateWalk = animateWalk; // 繁體中文註解：讓其他程式也能呼叫公仔步行動畫函式。
function createStampPoints() { // 繁體中文註解：建立五個集章地點、地面圓環與地點介紹。
  const points = [ // 繁體中文註解：定義每個集章點的座標、名稱與介紹文字。
    { number: 1, name: "放射城市", description: "從中央廣場出發，沿著環形街區探索城市日常。", x: 0, z: 0 }, // 繁體中文註解：設定中央城市的第一個集章點。
    { number: 2, name: "林間公園", description: "走進濃密林蔭，聽水波和樹葉一起輕輕唱歌。", x: -14.5, z: 0 }, // 繁體中文註解：設定西側公園的集章點。
    { number: 3, name: "住宅新城", description: "漫步於明亮的住宅街區，看看島上熱鬧的城市生活。", x: 14.5, z: 0 }, // 繁體中文註解：設定東側住宅區的集章點。
    { number: 4, name: "科技綠城", description: "來到科技與綠意共存的高塔城，欣賞湖上的未來風景。", x: 0, z: -14.5 }, // 繁體中文註解：設定北側科技城的集章點。
    { number: 5, name: "鄉村田園", description: "在田園小屋旁放慢腳步，為這趟浮島旅程畫下句點。", x: 0, z: 14.5 } // 繁體中文註解：設定南側田園的集章點。
  ]; // 繁體中文註解：結束五個集章點資料列表。
  for (const point of points) { // 繁體中文註解：為每個地點建立地面集章圓圈。
    const material = new THREE.MeshBasicMaterial({ color: 0xf28b42, transparent: true, opacity: 0.78, side: THREE.DoubleSide }); // 繁體中文註解：建立尚未集章時的橘色圓圈材質。
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.7, 40), material); // 繁體中文註解：建立顯眼的橘色環狀地面標記。
    ring.rotation.x = -Math.PI / 2; // 繁體中文註解：將環形標記平放在平台表面。
    ring.position.set(point.x, 0.405, point.z); // 繁體中文註解：將標記放在集章點座標上方。
    ring.userData.stampNumber = point.number; // 繁體中文註解：保存圓圈對應的集章編號。
    scene.add(ring); // 繁體中文註解：將集章圓圈加入場景。
    point.ring = ring; // 繁體中文註解：保存圓圈以便蓋章後變更顏色。
  } // 繁體中文註解：結束集章圓圈建立迴圈。
  return points; // 繁體中文註解：回傳五個集章地點資料。
} // 繁體中文註解：結束集章點建立函式。
function isWalkableAt(x, z) { // 繁體中文註解：判斷角色整個碰撞範圍是否仍在平台或橋面上。
  return walkableSurfaces.some((surface) => { // 繁體中文註解：檢查目前位置是否落在任一可行走表面。
    if (surface.type === "platform") return Math.abs(x - surface.x) <= surface.half - playerRadius && Math.abs(z - surface.z) <= surface.half - playerRadius; // 繁體中文註解：限制公仔留在方形平台安全邊界內。
    const dx = x - surface.x; // 繁體中文註解：計算公仔與橋面中心的水平差。
    const dz = z - surface.z; // 繁體中文註解：計算公仔與橋面中心的深度差。
    const localX = dx * Math.cos(surface.yaw) - dz * Math.sin(surface.yaw); // 繁體中文註解：將位置轉換到橋面局部橫向座標。
    const localZ = dx * Math.sin(surface.yaw) + dz * Math.cos(surface.yaw); // 繁體中文註解：將位置轉換到橋面局部縱向座標。
    return Math.abs(localX) <= surface.halfWidth - playerRadius && Math.abs(localZ) <= surface.halfLength + playerRadius; // 繁體中文註解：限制公仔留在橋面欄杆內側。
  }); // 繁體中文註解：結束可行走表面檢查。
} // 繁體中文註解：結束行走範圍判斷函式。
function canOccupy(x, z) { // 繁體中文註解：同時檢查平台邊界與周圍設施碰撞。
  if (!isWalkableAt(x, z)) return false; // 繁體中文註解：若角色會踏出平台或橋面則禁止移動。
  return !obstacles.some((obstacle) => Math.hypot(x - obstacle.x, z - obstacle.z) < obstacle.radius + playerRadius); // 繁體中文註解：避免角色穿過樹木、長椅或路燈。
} // 繁體中文註解：結束安全移動位置判斷。
function surfaceAt(x, z) { // 繁體中文註解：找出角色或點擊位置所在的平台與橋面。
  for (const surface of walkableSurfaces) { // 繁體中文註解：逐一檢查目前場景的可行走表面。
    if (surface.type === "platform" && Math.abs(x - surface.x) <= surface.half && Math.abs(z - surface.z) <= surface.half) return surface; // 繁體中文註解：回傳落在方形平台內的表面資料。
    if (surface.type === "bridge") { // 繁體中文註解：針對橋面計算其旋轉後的局部座標。
      const dx = x - surface.x; // 繁體中文註解：計算位置相對橋中心的水平差。
      const dz = z - surface.z; // 繁體中文註解：計算位置相對橋中心的深度差。
      const localX = dx * Math.cos(surface.yaw) - dz * Math.sin(surface.yaw); // 繁體中文註解：取得橋面局部橫向距離。
      const localZ = dx * Math.sin(surface.yaw) + dz * Math.cos(surface.yaw); // 繁體中文註解：取得橋面局部縱向距離。
      if (Math.abs(localX) <= surface.halfWidth && Math.abs(localZ) <= surface.halfLength) return surface; // 繁體中文註解：回傳落在橋面內的表面資料。
    } // 繁體中文註解：結束橋面表面判斷。
  } // 繁體中文註解：結束可行走表面搜尋。
  return null; // 繁體中文註解：水面上沒有可通行的平台時回傳空值。
} // 繁體中文註解：結束表面搜尋函式。
function platformIndexFor(surface, x, z) { // 繁體中文註解：取得角色或目的地最接近的相鄰平台索引。
  if (surface.type === "platform") return surface.index; // 繁體中文註解：若位於平台上則直接使用平台索引。
  const bridge = bridges[surface.index]; // 繁體中文註解：讀取橋面連接的兩座平台資訊。
  const from = platformPositions[bridge.from]; // 繁體中文註解：取得橋梁起點平台中心。
  const to = platformPositions[bridge.to]; // 繁體中文註解：取得橋梁終點平台中心。
  return Math.hypot(x - from[0], z - from[1]) <= Math.hypot(x - to[0], z - to[1]) ? bridge.from : bridge.to; // 繁體中文註解：選取距離角色或目的地最近的平台端點。
} // 繁體中文註解：結束最近平台索引判斷。
function setWalkRoute(targetX, targetZ) { // 繁體中文註解：經由相連橋梁為公仔建立可行走的導航路徑。
  const targetSurface = surfaceAt(targetX, targetZ); // 繁體中文註解：確認目的地位於平台或橋面上。
  if (!targetSurface || !canOccupy(targetX, targetZ)) return false; // 繁體中文註解：拒絕水面、平台外或設施碰撞範圍內的目的地。
  const currentSurface = surfaceAt(character.position.x, character.position.z); // 繁體中文註解：取得公仔目前所在的可行走表面。
  const startIndex = currentSurface ? platformIndexFor(currentSurface, character.position.x, character.position.z) : 0; // 繁體中文註解：計算目前路徑起點平台。
  const targetIndex = platformIndexFor(targetSurface, targetX, targetZ); // 繁體中文註解：計算目的地所在的平台路徑索引。
  const nextRoute = []; // 繁體中文註解：建立新的連續橋面導航點清單。
  const previous = new Map([[startIndex, null]]); // 繁體中文註解：建立放射狀橋梁網路的廣度優先搜尋紀錄。
  const pending = [startIndex]; // 繁體中文註解：從角色所在平台開始搜尋可達目的地。
  while (pending.length > 0 && !previous.has(targetIndex)) {
    const current = pending.shift();
    for (const [edgeIndex, bridge] of bridges.entries()) {
      const neighbor = bridge.from === current ? bridge.to : bridge.to === current ? bridge.from : null;
      if (neighbor !== null && !previous.has(neighbor)) {
        previous.set(neighbor, { platform: current, edge: edgeIndex });
        pending.push(neighbor);
      }
    }
  }
  const edgePath = [];
  for (let current = targetIndex; current !== startIndex;) {
    const step = previous.get(current);
    if (!step) return false;
    edgePath.unshift({ edge: step.edge, platform: current });
    current = step.platform;
  }
  for (const step of edgePath) {
    const bridge = bridges[step.edge];
    nextRoute.push({ x: bridge.x, z: bridge.z });
    nextRoute.push({ x: platformPositions[step.platform][0], z: platformPositions[step.platform][1] });
  }
  if (targetSurface.type === "bridge" && currentSurface?.type === "bridge" && currentSurface.index === targetSurface.index) nextRoute.length = 0; // 繁體中文註解：若起終點在同一座橋則直接走向點擊位置。
  nextRoute.push({ x: targetX, z: targetZ }); // 繁體中文註解：將實際目的地加入路徑終點。
  route = nextRoute; // 繁體中文註解：套用新路徑並接手角色自動行走。
  return true; // 繁體中文註解：回報已成功建立導航路徑。
} // 繁體中文註解：結束路徑建立函式。
function handleGameClick(x, y, width, height) { // 繁體中文註解：處理 p5 標籤點擊與 three.js 地面射線導航。
  for (const hit of stampHitAreas) { // 繁體中文註解：先檢查滑鼠是否點到 p5 繪製的集章地點標籤。
    if (x >= hit.left && x <= hit.right && y >= hit.top && y <= hit.bottom) return setWalkRoute(hit.point.x, hit.point.z); // 繁體中文註解：點擊白色標籤時沿平台與橋梁走向該地點。
  } // 繁體中文註解：結束標籤點擊判斷。
  pointerNdc.set((x / width) * 2 - 1, -(y / height) * 2 + 1); // 繁體中文註解：將 p5 畫布座標轉換成攝影機射線座標。
  raycaster.setFromCamera(pointerNdc, camera); // 繁體中文註解：從正交攝影機向滑鼠位置發射射線。
  const hits = raycaster.intersectObjects(walkableSurfaces.map((surface) => surface.mesh), false); // 繁體中文註解：只偵測平台頂面與橋面以避免點到水面。
  if (hits.length === 0) return false; // 繁體中文註解：沒有點到平台或橋面時不移動角色。
  return setWalkRoute(hits[0].point.x, hits[0].point.z); // 繁體中文註解：將角色導航至射線命中的地面座標。
} // 繁體中文註解：結束點擊地面導航函式。
const stampHitAreas = []; // 繁體中文註解：保存 p5 畫出的集章標籤位置供點擊偵測。
function updateGame(deltaSeconds) { // 繁體中文註解：由 p5.js 主迴圈更新移動、碰撞、集章與攝影機。
  const delta = Math.min(deltaSeconds, 0.05); // 繁體中文註解：限制單格時間避免移動過快穿越碰撞物件。
  elapsedWalkTime += delta; // 繁體中文註解：讓場景公仔的正弦步行動畫持續前進。
  const yaw = Math.PI / 4 + window.sceneControls.yaw; // 繁體中文註解：讀取目前斜視攝影機的水平方向。
  let inputX = 0; // 繁體中文註解：初始化相對攝影機的左右移動輸入。
  let inputZ = 0; // 繁體中文註解：初始化相對攝影機的前後移動輸入。
  if (keysDown.has("ArrowRight")) inputX += 1; // 繁體中文註解：將右方向鍵轉換為向畫面右方行走。
  if (keysDown.has("ArrowLeft")) inputX -= 1; // 繁體中文註解：將左方向鍵轉換為向畫面左方行走。
  if (keysDown.has("ArrowUp")) inputZ += 1; // 繁體中文註解：將上方向鍵轉換為向畫面前方行走。
  if (keysDown.has("ArrowDown")) inputZ -= 1; // 繁體中文註解：將下方向鍵轉換為向畫面後方行走。
  if (inputX !== 0 || inputZ !== 0) { // 繁體中文註解：方向鍵輸入優先於自動導航路徑。
    route = []; // 繁體中文註解：手動操作時清除目前自動導航。
    const length = Math.hypot(inputX, inputZ); // 繁體中文註解：計算斜向輸入長度以保持速度一致。
    const directionX = inputX / length; // 繁體中文註解：正規化左右輸入並保留原始方向。
    const directionZ = inputZ / length; // 繁體中文註解：正規化前後輸入並保留原始方向。
    const rightX = Math.cos(yaw); // 繁體中文註解：計算畫面右方向在世界座標中的水平分量。
    const rightZ = -Math.sin(yaw); // 繁體中文註解：計算畫面右方向在世界座標中的深度分量。
    const forwardX = -Math.sin(yaw); // 繁體中文註解：計算畫面前方向在世界座標中的水平分量。
    const forwardZ = -Math.cos(yaw); // 繁體中文註解：計算畫面前方向在世界座標中的深度分量。
    inputX = (rightX * directionX + forwardX * directionZ) * 3.2 * delta; // 繁體中文註解：將螢幕方向換算為世界水平位移並加快行走速度。
    inputZ = (rightZ * directionX + forwardZ * directionZ) * 3.2 * delta; // 繁體中文註解：將螢幕方向換算為世界深度位移並加快行走速度。
  } else if (route.length > 0) { // 繁體中文註解：沒有方向鍵時沿滑鼠或標籤設定的路線前進。
    const waypoint = route[0]; // 繁體中文註解：取得目前導航路徑的下一個目標點。
    const dx = waypoint.x - character.position.x; // 繁體中文註解：計算路徑點的水平方向與距離。
    const dz = waypoint.z - character.position.z; // 繁體中文註解：計算路徑點的深度方向與距離。
    const distance = Math.hypot(dx, dz); // 繁體中文註解：計算角色到路徑點的直線距離。
    if (distance < 0.2) route.shift(); // 繁體中文註解：抵達路徑點後切換至下一個導航點。
    else { inputX = (dx / distance) * 3.05 * delta; inputZ = (dz / distance) * 3.05 * delta; } // 繁體中文註解：以較快速度將角色沿路徑方向推進。
  } // 繁體中文註解：結束方向鍵與自動導航輸入判斷。
  const moving = inputX !== 0 || inputZ !== 0; // 繁體中文註解：判斷本影格是否有移動輸入。
  if (moving) { // 繁體中文註解：移動時檢查地面邊界並沿障礙物邊緣滑行。
    const startX = character.position.x; // 繁體中文註解：保存本影格移動前的角色水平座標。
    const startZ = character.position.z; // 繁體中文註解：保存本影格移動前的角色深度座標。
    if (!isWalkableAt(startX + inputX, startZ + inputZ)) { // 繁體中文註解：碰到平台邊界時先將移動限制在安全地面。
      if (isWalkableAt(startX + inputX, startZ)) inputZ = 0; // 繁體中文註解：沿平台邊緣保留安全的水平位移。
      else if (isWalkableAt(startX, startZ + inputZ)) inputX = 0; // 繁體中文註解：沿平台邊緣保留安全的深度位移。
      else { inputX = 0; inputZ = 0; } // 繁體中文註解：若兩個方向皆離開地面則停止移動。
    } // 繁體中文註解：結束行走表面邊界限制。
    for (let attempt = 0; attempt < 3; attempt += 1) { // 繁體中文註解：最多解算三次碰撞以同時避開多個相鄰障礙。
      const nextX = startX + inputX; // 繁體中文註解：計算套用滑行位移後的水平座標。
      const nextZ = startZ + inputZ; // 繁體中文註解：計算套用滑行位移後的深度座標。
      const blocking = obstacles.find((obstacle) => Math.hypot(nextX - obstacle.x, nextZ - obstacle.z) < obstacle.radius + playerRadius); // 繁體中文註解：找出角色移動方向上最近的阻擋設施。
      if (!blocking) { if (isWalkableAt(nextX, nextZ)) character.position.set(nextX, 0.37, nextZ); break; } // 繁體中文註解：沒有障礙物時套用可行走範圍內的完整位移。
      const normalLength = Math.hypot(startX - blocking.x, startZ - blocking.z) || 1; // 繁體中文註解：計算由障礙物中心指向角色的碰撞法線長度。
      const normalX = (startX - blocking.x) / normalLength; // 繁體中文註解：取得碰撞法線的水平分量。
      const normalZ = (startZ - blocking.z) / normalLength; // 繁體中文註解：取得碰撞法線的深度分量。
      const inward = inputX * normalX + inputZ * normalZ; // 繁體中文註解：計算移動量朝向障礙物的內向分量。
      if (inward >= 0) break; // 繁體中文註解：沒有朝障礙物前進時停止不必要的碰撞修正。
      inputX -= inward * normalX; // 繁體中文註解：移除朝向障礙物的水平分量以沿邊滑過。
      inputZ -= inward * normalZ; // 繁體中文註解：移除朝向障礙物的深度分量以沿邊滑過。
    } // 繁體中文註解：結束障礙物切線滑行解算。
    const resolvedX = startX + inputX; // 繁體中文註解：取得碰撞滑行解算後的角色水平位置。
    const resolvedZ = startZ + inputZ; // 繁體中文註解：取得碰撞滑行解算後的角色深度位置。
    if (canOccupy(resolvedX, resolvedZ)) character.position.set(resolvedX, 0.37, resolvedZ); // 繁體中文註解：套用沒有平台或設施碰撞的最終滑行位置。
    const facingX = inputX / Math.max(delta, 0.001); // 繁體中文註解：取出公仔預期面向的水平方向。
    const facingZ = inputZ / Math.max(delta, 0.001); // 繁體中文註解：取出公仔預期面向的深度方向。
    if (Math.hypot(facingX, facingZ) > 0) character.rotation.y = Math.atan2(facingX, facingZ); // 繁體中文註解：讓公仔面朝移動方向。
  } // 繁體中文註解：結束角色移動更新。
  animateWalk(character, elapsedWalkTime, moving); // 繁體中文註解：依照移動狀態更新手臂與腿部正弦擺動。
  for (const walker of walkers) { // 繁體中文註解：逐一更新平台上的散步公仔。
    const patrol = walker.userData.patrol; // 繁體中文註解：讀取公仔自己的散步路線資料。
    const phase = elapsedWalkTime * patrol.speed + patrol.phase; // 繁體中文註解：計算公仔目前沿步道往返的位置相位。
    walker.position.x = patrol.centerX + Math.sin(phase) * patrol.amplitude; // 繁體中文註解：讓公仔沿島嶼中央步道左右散步。
    walker.rotation.y = Math.cos(phase) >= 0 ? Math.PI / 2 : -Math.PI / 2; // 繁體中文註解：依散步方向轉動公仔面向。
    animateWalk(walker, phase, true); // 繁體中文註解：讓散步公仔持續擺動手臂與腿部。
  } // 繁體中文註解：結束散步公仔更新迴圈。
  for (const point of stamps) { // 繁體中文註解：檢查公仔是否走進尚未取得的集章圓圈。
    if (!collectedStamps.has(point.number) && Math.hypot(character.position.x - point.x, character.position.z - point.z) < 0.76) { // 繁體中文註解：判定角色進入橘色圓圈的集章範圍。
      collectedStamps.add(point.number); // 繁體中文註解：記錄本次取得的集章編號。
      point.ring.material.color.set(0x56c895); // 繁體中文註解：將已集章的地面圓圈變成綠色。
      point.ring.material.opacity = 0.92; // 繁體中文註解：讓完成集章的圓圈更加醒目。
      activeDescription = point.description; // 繁體中文註解：在畫面下方顯示目前地點的介紹。
    } // 繁體中文註解：結束單一地點集章判斷。
  } // 繁體中文註解：結束五個集章點檢查。
  updateCamera(delta); // 繁體中文註解：以平滑方式將攝影機跟隨公仔位置。
  renderer.render(scene, camera); // 繁體中文註解：由 p5.js 主迴圈驅動 three.js 繪製場景。
} // 繁體中文註解：結束場景遊戲更新函式。
function drawGameHUD(p) { // 繁體中文註解：使用 p5.js 畫出集章標籤、進度與地點介紹。
  stampHitAreas.length = 0; // 繁體中文註解：清除上一影格的標籤點擊區。
  for (const point of stamps) { // 繁體中文註解：逐一繪製場景上方的地點名稱膠囊標籤。
    const projected = new THREE.Vector3(point.x, 3.1, point.z).project(camera); // 繁體中文註解：將地點上方的世界座標投影至攝影機畫面。
    let screenX = (projected.x * 0.5 + 0.5) * p.width; // 繁體中文註解：換算標籤的畫布水平座標。
    let screenY = (-projected.y * 0.5 + 0.5) * p.height; // 繁體中文註解：換算標籤的畫布垂直座標。
    if (projected.z < -1 || projected.z > 1 || screenX < -100 || screenX > p.width + 100 || screenY < -50 || screenY > p.height + 50) continue; // 繁體中文註解：略過攝影機之外或完全看不見的地點標籤。
    const labelWidth = 128; // 繁體中文註解：設定白色膠囊標籤的固定寬度。
    const labelHeight = 34; // 繁體中文註解：設定白色膠囊標籤的固定高度。
    if (screenX - labelWidth / 2 < 316 && screenY < 360) screenX = 316 + labelWidth / 2; // 繁體中文註解：將左上角的地點標籤移離控制面板以維持可讀和可點擊。
    screenX = THREE.MathUtils.clamp(screenX, labelWidth / 2 + 8, p.width - labelWidth / 2 - 8); // 繁體中文註解：避免地點標籤超出畫面左右邊界。
    for (let attempt = 0; attempt < stamps.length; attempt += 1) { // 繁體中文註解：逐次調整標籤位置以避免與先前標籤重疊。
      const overlaps = stampHitAreas.some((hit) => Math.abs(screenX - (hit.left + hit.right) / 2) < labelWidth && Math.abs(screenY - (hit.top + hit.bottom) / 2) < labelHeight + 4); // 繁體中文註解：檢查新標籤是否與已繪製標籤相交。
      if (!overlaps) break; // 繁體中文註解：沒有重疊時保留目前標籤位置。
      screenY += screenY + labelHeight + 12 < p.height - 110 ? labelHeight + 12 : -(labelHeight + 12); // 繁體中文註解：移動標籤並避開畫面下方的說明卡片。
      screenY = THREE.MathUtils.clamp(screenY, labelHeight / 2 + 8, p.height - labelHeight / 2 - 110); // 繁體中文註解：限制標籤位置在可見且不遮住底部介面的區域。
    } // 繁體中文註解：結束標籤避讓調整。
    p.push(); // 繁體中文註解：隔離 p5.js 標籤繪圖樣式。
    p.rectMode(p.CENTER); // 繁體中文註解：以中心座標定位圓角膠囊。
    p.noStroke(); // 繁體中文註解：移除白色標籤外框。
    p.fill(20, 52, 70, 52); // 繁體中文註解：設定膠囊標籤下方的柔和陰影。
    p.rect(screenX + 1, screenY + 3, labelWidth, labelHeight, 18); // 繁體中文註解：繪製標籤的輕微投影。
    p.fill(255, 252, 243, 244); // 繁體中文註解：設定不透明的白色膠囊標籤底色。
    p.rect(screenX, screenY, labelWidth, labelHeight, 18); // 繁體中文註解：繪製白色圓角膠囊標籤。
    p.fill(collectedStamps.has(point.number) ? p.color(69, 183, 132) : p.color(240, 139, 62)); // 繁體中文註解：依集章狀態設定標籤編號徽章顏色。
    p.circle(screenX - 44, screenY, 22); // 繁體中文註解：繪製標籤左側的圓形集章編號。
    p.fill(255); // 繁體中文註解：設定集章編號為白色文字。
    p.textAlign(p.CENTER, p.CENTER); // 繁體中文註解：將集章編號置中於圓形徽章。
    p.textSize(12); // 繁體中文註解：設定集章編號字級。
    p.text(String(point.number), screenX - 44, screenY - 0.5); // 繁體中文註解：顯示目前地點的編號。
    p.fill(35, 57, 67); // 繁體中文註解：設定地點名稱的深色文字。
    p.textAlign(p.LEFT, p.CENTER); // 繁體中文註解：將地點名稱靠左並垂直置中。
    p.textSize(12); // 繁體中文註解：設定地點名稱文字尺寸。
    p.text(point.name, screenX - 28, screenY); // 繁體中文註解：以 p5.js 畫出白色膠囊地點名稱。
    p.pop(); // 繁體中文註解：還原繪製前的 p5.js 樣式。
    stampHitAreas.push({ left: screenX - labelWidth / 2, right: screenX + labelWidth / 2, top: screenY - labelHeight / 2, bottom: screenY + labelHeight / 2, point }); // 繁體中文註解：保存標籤矩形供滑鼠點擊導航使用。
  } // 繁體中文註解：結束地點標籤繪製迴圈。
  p.push(); // 繁體中文註解：隔離 p5.js 進度與說明介面的繪圖樣式。
  p.noStroke(); // 繁體中文註解：移除集章進度底板外框。
  p.fill(255, 255, 255, 24); // 繁體中文註解：設定集章進度膠囊的半透明底色。
  p.rect(190, 108, 108, 27, 14); // 繁體中文註解：在左上角控制面板中繪製集章進度膠囊。
  p.fill(255, 218, 125); // 繁體中文註解：使用暖黃色凸顯集章進度數字。
  p.textAlign(p.CENTER, p.CENTER); // 繁體中文註解：將進度文字置中於膠囊。
  p.textSize(12); // 繁體中文註解：設定進度文字尺寸。
  p.text("集章 " + collectedStamps.size + " / " + stamps.length, 244, 121); // 繁體中文註解：顯示目前已收集數量與總集章數。
  p.fill(12, 34, 52, 228); // 繁體中文註解：設定畫面下方地點說明卡片底色。
  p.rect(18, p.height - 89, 286, 67, 14); // 繁體中文註解：繪製固定於畫面下方的地點介紹卡片。
  p.fill(158, 232, 224); // 繁體中文註解：設定地點說明卡片的小標題顏色。
  p.textAlign(p.LEFT, p.BASELINE); // 繁體中文註解：將地點說明小標題靠左對齊。
  p.textSize(10); // 繁體中文註解：設定地點說明小標題字級。
  p.text("浮島手記", 32, p.height - 64); // 繁體中文註解：顯示地點介紹卡片標題。
  p.fill(255); // 繁體中文註解：設定地點說明內文顏色。
  p.textSize(12); // 繁體中文註解：設定地點說明內文字級。
  const descriptionLines = activeDescription.match(/.{1,18}/gu) || [activeDescription]; // 繁體中文註解：將中文地點介紹切成適合卡片寬度的短行。
  p.text(descriptionLines[0], 32, p.height - 43); // 繁體中文註解：顯示地點介紹的第一行。
  if (descriptionLines[1]) p.text(descriptionLines[1], 32, p.height - 27); // 繁體中文註解：需要時顯示地點介紹的第二行。
  if (collectedStamps.size === stamps.length) { // 繁體中文註解：所有集章完成時顯示完成訊息。
    p.fill(12, 34, 52, 230); // 繁體中文註解：設定集章完成提示卡片底色。
    p.rect(p.width / 2 - 142, 20, 284, 54, 16); // 繁體中文註解：在畫面上方中央繪製完成提示卡片。
    p.fill(255, 224, 142); // 繁體中文註解：設定完成祝賀文字的暖黃色。
    p.textAlign(p.CENTER, p.CENTER); // 繁體中文註解：將完成祝賀文字置中。
    p.textSize(18); // 繁體中文註解：設定完成祝賀文字尺寸。
    p.text("五枚印章收集完成！", p.width / 2, 47); // 繁體中文註解：顯示浮島散步集章完成訊息。
  } // 繁體中文註解：結束集章完成訊息判斷。
  p.pop(); // 繁體中文註解：還原進度與說明卡片前的繪圖樣式。
} // 繁體中文註解：結束 p5.js 集章介面繪製函式。
function createStripeTexture() { // 繁體中文註解：以 Canvas 製作黃黑斜紋貼圖。
  const canvas = document.createElement("canvas"); // 繁體中文註解：建立離屏貼圖畫布。
  canvas.width = 256; // 繁體中文註解：設定貼圖畫布寬度。
  canvas.height = 128; // 繁體中文註解：設定貼圖畫布高度。
  const context = canvas.getContext("2d"); // 繁體中文註解：取得 2D 繪圖環境。
  context.fillStyle = "#202a2d"; // 繁體中文註解：設定斜紋底色為黑灰色。
  context.fillRect(0, 0, canvas.width, canvas.height); // 繁體中文註解：填滿貼圖底色。
  context.strokeStyle = "#ffd02e"; // 繁體中文註解：設定警示斜紋為黃色。
  context.lineWidth = 28; // 繁體中文註解：設定警示斜紋寬度。
  for (let x = -128; x < 384; x += 54) { // 繁體中文註解：逐條繪製等距斜紋。
    context.beginPath(); // 繁體中文註解：開始繪製一條斜線。
    context.moveTo(x, 0); // 繁體中文註解：設定斜線起點。
    context.lineTo(x + 128, canvas.height); // 繁體中文註解：設定斜線終點。
    context.stroke(); // 繁體中文註解：繪製目前的警示斜線。
  } // 繁體中文註解：結束斜紋繪製迴圈。
  const texture = new THREE.CanvasTexture(canvas); // 繁體中文註解：將畫布轉為 three.js 貼圖。
  texture.colorSpace = THREE.SRGBColorSpace; // 繁體中文註解：以 sRGB 色彩空間呈現斜紋。
  texture.wrapS = THREE.RepeatWrapping; // 繁體中文註解：允許貼圖沿水平方向重複。
  texture.wrapT = THREE.RepeatWrapping; // 繁體中文註解：允許貼圖沿垂直方向重複。
  texture.repeat.set(2.4, 1); // 繁體中文註解：讓斜紋在平台側面重複排列。
  return texture; // 繁體中文註解：回傳完成的斜紋貼圖。
} // 繁體中文註解：結束斜紋貼圖製作。
function createPlatform(x, z, index, platformSize) { // 繁體中文註解：建立指定大小的方形浮島平台並登記其行走表面。
  const group = new THREE.Group(); // 繁體中文註解：建立平台物件群組。
  group.position.set(x, 0, z); // 繁體中文註解：設定平台在水面上的位置。
  const base = new THREE.Mesh(new THREE.BoxGeometry(platformSize, 0.82, platformSize), materials.platform); // 繁體中文註解：建立厚實的深青色平台基座。
  base.position.y = -0.16; // 繁體中文註解：讓平台基座略微浮出水面。
  base.castShadow = true; // 繁體中文註解：讓平台基座投射柔和陰影。
  base.receiveShadow = true; // 繁體中文註解：讓平台基座接收物件陰影。
  group.add(base); // 繁體中文註解：將平台基座加入群組。
  const top = new THREE.Mesh(new THREE.BoxGeometry(platformSize - 0.12, 0.12, platformSize - 0.12), materials.deck); // 繁體中文註解：建立淺色方形平台表面。
  top.position.y = 0.31; // 繁體中文註解：將平台表面放在基座頂部。
  top.receiveShadow = true; // 繁體中文註解：讓平台表面接收設施陰影。
  walkableSurfaces.push({ mesh: top, type: "platform", index, x, z, half: (platformSize - 0.12) / 2 }); // 繁體中文註解：登記平台表面供滑鼠點擊與角色移動使用。
  group.add(top); // 繁體中文註解：將平台表面加入群組。
  const sideY = -0.16; // 繁體中文註解：設定四周警示斜紋面中心高度。
  const sideHeight = 0.72; // 繁體中文註解：設定警示斜紋側面高度。
  const sideOffset = platformSize / 2 + 0.006; // 繁體中文註解：設定斜紋面略微超出平台邊緣的位置。
  const front = new THREE.Mesh(new THREE.PlaneGeometry(platformSize, sideHeight), materials.stripe); // 繁體中文註解：建立平台前側警示斜紋面。
  front.position.set(0, sideY, sideOffset); // 繁體中文註解：將斜紋面放在平台前側。
  front.castShadow = true; // 繁體中文註解：讓斜紋面投射陰影。
  group.add(front); // 繁體中文註解：將前側斜紋面加入平台。
  const back = front.clone(); // 繁體中文註解：複製前側斜紋面作為後側裝飾。
  back.position.z = -sideOffset; // 繁體中文註解：將斜紋面移至平台後側。
  back.rotation.y = Math.PI; // 繁體中文註解：翻轉後側斜紋面的朝向。
  group.add(back); // 繁體中文註解：將後側斜紋面加入平台。
  const left = new THREE.Mesh(new THREE.PlaneGeometry(platformSize, sideHeight), materials.stripe); // 繁體中文註解：建立平台左側警示斜紋面。
  left.position.set(-sideOffset, sideY, 0); // 繁體中文註解：將斜紋面放在平台左側。
  left.rotation.y = -Math.PI / 2; // 繁體中文註解：轉向左側平台外壁。
  left.castShadow = true; // 繁體中文註解：讓左側斜紋面投射陰影。
  group.add(left); // 繁體中文註解：將左側斜紋面加入平台。
  const right = left.clone(); // 繁體中文註解：複製左側斜紋面作為右側裝飾。
  right.position.x = sideOffset; // 繁體中文註解：將斜紋面移至平台右側。
  right.rotation.y = Math.PI / 2; // 繁體中文註解：轉向右側平台外壁。
  group.add(right); // 繁體中文註解：將右側斜紋面加入平台。
  return group; // 繁體中文註解：回傳完成的平台群組。
} // 繁體中文註解：結束平台建立函式。
function createBridge(start, end, index, startSize, endSize) { // 繁體中文註解：在兩座不同大小的平台之間建立連接橋梁。
  const dx = end[0] - start[0]; // 繁體中文註解：計算橋梁的水平位移。
  const dz = end[1] - start[1]; // 繁體中文註解：計算橋梁的深度位移。
  const distance = Math.hypot(dx, dz); // 繁體中文註解：計算兩座平台中心之間的距離。
  const length = distance - (startSize + endSize) / 2 + 0.28; // 繁體中文註解：按兩端平台邊界計算橋梁長度。
  const group = new THREE.Group(); // 繁體中文註解：建立橋梁物件群組。
  const centerOffset = (startSize - endSize) / 4; // 繁體中文註解：修正平台大小不同時橋梁中心的偏移量。
  group.position.set((start[0] + end[0]) / 2 + (dx / distance) * centerOffset, 0, (start[1] + end[1]) / 2 + (dz / distance) * centerOffset); // 繁體中文註解：將橋梁放在兩個平台邊界之間。
  group.rotation.y = Math.atan2(dx, dz); // 繁體中文註解：讓橋梁朝向下一座平台。
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.17, length), materials.bridge); // 繁體中文註解：建立窄版暖木色橋面。
  deck.position.y = 0.34; // 繁體中文註解：讓橋面與平台表面保持接合。
  deck.castShadow = true; // 繁體中文註解：讓橋面投射陰影。
  deck.receiveShadow = true; // 繁體中文註解：讓橋面接收欄杆陰影。
  walkableSurfaces.push({ mesh: deck, type: "bridge", index, x: group.position.x, z: group.position.z, yaw: group.rotation.y, halfWidth: 0.71, halfLength: length / 2 }); // 繁體中文註解：登記橋面方向與範圍供角色安全通行。
  group.add(deck); // 繁體中文註解：將橋面加入橋梁群組。
  for (const side of [-0.66, 0.66]) { // 繁體中文註解：在橋面兩側分別建立黃色欄杆。
    for (const endZ of [-length / 2 + 0.06, 0, length / 2 - 0.06]) { // 繁體中文註解：沿欄杆長度放置端點與中間支柱。
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.72, 0.085), materials.rail); // 繁體中文註解：建立方形黃色欄杆支柱。
      post.position.set(side, 0.78, endZ); // 繁體中文註解：將支柱固定在橋面外側。
      post.castShadow = true; // 繁體中文註解：讓欄杆支柱投射陰影。
      group.add(post); // 繁體中文註解：將欄杆支柱加入橋梁。
    } // 繁體中文註解：結束單側欄杆支柱配置。
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.12, length), materials.rail); // 繁體中文註解：建立連接欄杆支柱的黃色扶手。
    rail.position.set(side, 1.13, 0); // 繁體中文註解：將扶手放置在欄杆頂端。
    rail.castShadow = true; // 繁體中文註解：讓扶手投射陰影。
    group.add(rail); // 繁體中文註解：將扶手加入橋梁。
    const lowerRail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, length), materials.rail); // 繁體中文註解：建立欄杆中段的細黃色橫桿。
    lowerRail.position.set(side, 0.68, 0); // 繁體中文註解：將橫桿放置在支柱中段。
    group.add(lowerRail); // 繁體中文註解：將中段橫桿加入橋梁。
  } // 繁體中文註解：結束橋梁兩側欄杆建立。
  return group; // 繁體中文註解：回傳完成的橋梁群組。
} // 繁體中文註解：結束橋梁建立函式。
function createTree(x, z, scale = 1) { // 繁體中文註解：使用圓柱與多面體球冠建立低多邊形樹。
  const tree = new THREE.Group(); // 繁體中文註解：建立樹木物件群組。
  tree.position.set(x, 0.37, z); // 繁體中文註解：將樹木底部放在平台表面。
  tree.scale.setScalar(scale); // 繁體中文註解：設定樹木的整體縮放比例。
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.02, 6), materials.trunk); // 繁體中文註解：建立低多邊形圓柱樹幹。
  trunk.position.y = 0.53; // 繁體中文註解：將樹幹置於樹木中心。
  trunk.castShadow = true; // 繁體中文註解：讓樹幹投射陰影。
  tree.add(trunk); // 繁體中文註解：將樹幹加入樹木群組。
  const lowerCanopy = new THREE.Mesh(new THREE.IcosahedronGeometry(0.78, 0), materials.leafA); // 繁體中文註解：建立樹冠下層的多面體球體。
  lowerCanopy.position.y = 1.25; // 繁體中文註解：將下層樹冠放在樹幹上方。
  lowerCanopy.scale.set(1, 1.15, 1); // 繁體中文註解：讓樹冠輪廓呈現自然的縱向比例。
  lowerCanopy.castShadow = true; // 繁體中文註解：讓下層樹冠投射陰影。
  tree.add(lowerCanopy); // 繁體中文註解：將下層樹冠加入樹木群組。
  const upperCanopy = new THREE.Mesh(new THREE.IcosahedronGeometry(0.58, 0), materials.leafB); // 繁體中文註解：建立樹冠上層的多面體球體。
  upperCanopy.position.set(0.05, 1.92, 0); // 繁體中文註解：將上層樹冠堆疊在下層樹冠之上。
  upperCanopy.castShadow = true; // 繁體中文註解：讓上層樹冠投射陰影。
  tree.add(upperCanopy); // 繁體中文註解：將上層樹冠加入樹木群組。
  return tree; // 繁體中文註解：回傳完成的低多邊形樹木。
} // 繁體中文註解：結束樹木建立函式。
function createBench(x, z) { // 繁體中文註解：以木板與方柱組合建立長椅。
  const bench = new THREE.Group(); // 繁體中文註解：建立長椅物件群組。
  bench.position.set(x, 0.37, z); // 繁體中文註解：將長椅底部放在平台表面。
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.13, 0.42), materials.bench); // 繁體中文註解：建立長椅木製座板。
  seat.position.y = 0.48; // 繁體中文註解：設定座板高度。
  seat.castShadow = true; // 繁體中文註解：讓座板投射陰影。
  seat.receiveShadow = true; // 繁體中文註解：讓座板接收陰影。
  bench.add(seat); // 繁體中文註解：將座板加入長椅群組。
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.48, 0.12), materials.bench); // 繁體中文註解：建立長椅木製靠背。
  back.position.set(0, 0.8, -0.17); // 繁體中文註解：將靠背固定在座板後緣。
  back.castShadow = true; // 繁體中文註解：讓靠背投射陰影。
  bench.add(back); // 繁體中文註解：將靠背加入長椅群組。
  for (const side of [-0.5, 0.5]) { // 繁體中文註解：在座板兩側建立金屬支腳。
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.47, 0.34), materials.metal); // 繁體中文註解：建立長椅金屬支腳。
    leg.position.set(side, 0.23, 0); // 繁體中文註解：將支腳固定於座板底部。
    leg.castShadow = true; // 繁體中文註解：讓支腳投射陰影。
    bench.add(leg); // 繁體中文註解：將支腳加入長椅群組。
  } // 繁體中文註解：結束長椅支腳建立。
  return bench; // 繁體中文註解：回傳完成的木製長椅。
} // 繁體中文註解：結束長椅建立函式。
function createLamp(x, z) { // 繁體中文註解：以圓柱、圓球與圓錐組合建立路燈。
  const lamp = new THREE.Group(); // 繁體中文註解：建立路燈物件群組。
  lamp.position.set(x, 0.37, z); // 繁體中文註解：將路燈底座放在平台表面。
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.095, 1.9, 7), materials.metal); // 繁體中文註解：建立細長的低多邊形金屬燈柱。
  pole.position.y = 0.98; // 繁體中文註解：將燈柱置於路燈群組中心。
  pole.castShadow = true; // 繁體中文註解：讓燈柱投射陰影。
  lamp.add(pole); // 繁體中文註解：將燈柱加入路燈群組。
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.24, 7), materials.metal); // 繁體中文註解：建立路燈頂部的多邊形遮罩。
  cap.position.y = 1.98; // 繁體中文註解：將遮罩放在燈柱頂端。
  lamp.add(cap); // 繁體中文註解：將遮罩加入路燈群組。
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 7, 5), materials.lamp); // 繁體中文註解：建立柔和暖黃色球形燈罩。
  bulb.position.y = 1.82; // 繁體中文註解：將燈罩放在遮罩下方。
  bulb.castShadow = true; // 繁體中文註解：讓燈罩投射陰影。
  lamp.add(bulb); // 繁體中文註解：將燈罩加入路燈群組。
  return lamp; // 繁體中文註解：回傳完成的低多邊形路燈。
} // 繁體中文註解：結束路燈建立函式。
function addWaterRipples() { // 繁體中文註解：在水面加入低調的圓形波紋。
  const rippleMaterial = new THREE.MeshBasicMaterial({ color: 0xd4f3f5, transparent: true, opacity: 0.2, side: THREE.DoubleSide }); // 繁體中文註解：建立半透明淺色波紋材質。
  const ripplePositions = [[-11, -7], [10, -7], [-10, 7], [10, 7], [0, -9]]; // 繁體中文註解：設定水面波紋的分散位置。
  for (const [x, z] of ripplePositions) { // 繁體中文註解：逐一建立水面波紋。
    const ripple = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.62, 48), rippleMaterial); // 繁體中文註解：建立薄環形水面波紋。
    ripple.rotation.x = -Math.PI / 2; // 繁體中文註解：將圓環轉為水平水面方向。
    ripple.position.set(x, -0.765, z); // 繁體中文註解：將波紋放在水面略上方。
    scene.add(ripple); // 繁體中文註解：將水面波紋加入場景。
  } // 繁體中文註解：結束波紋配置迴圈。
} // 繁體中文註解：結束水面波紋建立函式。
function resizeScene() { // 繁體中文註解：依照視窗尺寸調整攝影機與 3D 畫布。
  const width = window.innerWidth; // 繁體中文註解：取得瀏覽器視窗寬度。
  const height = window.innerHeight; // 繁體中文註解：取得瀏覽器視窗高度。
  const aspect = width / height; // 繁體中文註解：計算畫面寬高比例。
  const viewHeight = aspect < 1.15 ? 16 : 12; // 繁體中文註解：拉遠攝影機以同時看見中央城市與周圍四區。
  camera.left = -viewHeight * aspect; // 繁體中文註解：更新正交攝影機左界。
  camera.right = viewHeight * aspect; // 繁體中文註解：更新正交攝影機右界。
  camera.top = viewHeight; // 繁體中文註解：更新正交攝影機上界。
  camera.bottom = -viewHeight; // 繁體中文註解：更新正交攝影機下界。
  camera.updateProjectionMatrix(); // 繁體中文註解：套用新的攝影機投影設定。
  renderer.setSize(width, height); // 繁體中文註解：同步更新 WebGL 畫面大小。
} // 繁體中文註解：結束 3D 畫面尺寸調整。
function updateCamera(deltaSeconds) { // 繁體中文註解：依照 p5.js 操作狀態平滑追蹤角色並更新攝影機。
  const controls = window.sceneControls; // 繁體中文註解：取得由 p5.js 維護的場景操作狀態。
  const yaw = Math.PI / 4 + controls.yaw; // 繁體中文註解：以右上方斜角作為初始水平視角。
  const elevation = THREE.MathUtils.clamp(Math.PI / 4 + controls.elevation, 0.3, 1.35); // 繁體中文註解：限制相機維持斜俯視範圍。
  const horizontal = cameraDistance * Math.cos(elevation); // 繁體中文註解：計算攝影機在水平面上的距離。
  const screenOffset = window.innerWidth / window.innerHeight < 1.15 ? 3.1 : 0.6; // 繁體中文註解：在窄畫面將浮島移離左側操作面板。
  const desiredTarget = new THREE.Vector3(character.position.x - screenOffset * Math.cos(yaw), character.position.y, character.position.z + screenOffset * Math.sin(yaw)); // 繁體中文註解：以角色位置與畫面偏移計算攝影機追蹤目標。
  cameraTarget.lerp(desiredTarget, 1 - Math.exp(-deltaSeconds * 3.6)); // 繁體中文註解：使用指數平滑讓攝影機自然跟隨公仔。
  camera.position.set(cameraTarget.x + horizontal * Math.sin(yaw), cameraTarget.y + cameraDistance * Math.sin(elevation), cameraTarget.z + horizontal * Math.cos(yaw)); // 繁體中文註解：依照方向與高度設定攝影機位置。
  camera.zoom = controls.zoom; // 繁體中文註解：同步 p5.js 介面控制的縮放比例。
  camera.lookAt(cameraTarget); // 繁體中文註解：讓攝影機持續注視浮島場景中心。
  camera.updateProjectionMatrix(); // 繁體中文註解：更新縮放後的正交投影。
  for (const type of Object.keys(featureGroups)) { // 繁體中文註解：逐一同步可切換顯示的設施狀態。
    for (const group of featureGroups[type]) group.visible = controls[type]; // 繁體中文註解：依照面板選項顯示或隱藏設施。
  } // 繁體中文註解：結束場景設施顯示同步。
} // 繁體中文註解：結束攝影機與介面狀態更新。
window.addEventListener("resize", resizeScene); // 繁體中文註解：在視窗尺寸改變時重設 3D 畫面。
resizeScene(); // 繁體中文註解：初始化 3D 畫面尺寸。
