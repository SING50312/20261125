window.sceneControls = { trees: true, benches: true, lamps: true, yaw: 0, elevation: 0, zoom: 1, dragging: false, season: "spring", timeOfDay: "day" }; // 繁體中文註解：建立 3D 場景和操作介面共用的狀態。
const panelWidth = 286; // 繁體中文註解：設定左側控制面板寬度。
new p5((p) => { // 繁體中文註解：以 p5.js 實例模式建立介面與遊戲主迴圈。
  let pointerOnScene = false; // 繁體中文註解：記錄滑鼠是否按在場景而不是控制面板。
  let pointerCanNavigate = false; // 繁體中文註解：只有在場景空白處點擊才設定角色目的地。
  let pointerDragged = false; // 繁體中文註解：記錄本次滑鼠操作是否拖曳過視角。
  p.setup = () => { // 繁體中文註解：初始化滿版 p5.js 介面畫布。
    const canvas = p.createCanvas(p.windowWidth, p.windowHeight); // 繁體中文註解：建立符合視窗尺寸的介面畫布。
    canvas.parent("ui-layer"); // 繁體中文註解：將 p5.js 畫布加入介面容器。
    canvas.elt.setAttribute("aria-label", "浮島公園場景操作"); // 繁體中文註解：設定畫布的無障礙名稱。
    canvas.elt.tabIndex = 0; // 繁體中文註解：允許畫布取得鍵盤焦點。
    p.textFont("Arial, Noto Sans TC, sans-serif"); // 繁體中文註解：設定介面使用清晰的中英文字型。
  }; // 繁體中文註解：結束 p5.js 介面初始化。
  p.draw = () => { // 繁體中文註解：以 p5.js draw 作為角色與 3D 場景的主迴圈。
    p.clear(); // 繁體中文註解：清除介面畫布並保留透明背景。
    drawControlPanel(p); // 繁體中文註解：使用 p5.js 繪製場景標題和操作按鈕。
    if (window.parkGame) { // 繁體中文註解：等待 three.js 場景初始化完成後再更新遊戲。
      window.parkGame.update(p.deltaTime / 1000); // 繁體中文註解：使用 p5.js 影格時間更新角色、攝影機和集章狀態。
      window.parkGame.drawHUD(p); // 繁體中文註解：使用 p5.js 繪製地點標籤、進度和集章介紹。
    } // 繁體中文註解：結束遊戲初始化檢查。
  }; // 繁體中文註解：結束 p5.js 主迴圈。
  p.mousePressed = () => { // 繁體中文註解：判斷面板操作或從任意場景位置開始旋轉視角。
    if (isInsidePanel(p.mouseX, p.mouseY)) { // 繁體中文註解：避免點擊控制面板時觸發場景移動。
      if (p.mouseX >= 36 && p.mouseX <= 286 && p.mouseY >= 140 && p.mouseY <= 178) window.sceneControls.trees = !window.sceneControls.trees; // 繁體中文註解：切換樹木模型的顯示狀態。
      else if (p.mouseX >= 36 && p.mouseX <= 286 && p.mouseY >= 186 && p.mouseY <= 224) window.sceneControls.benches = !window.sceneControls.benches; // 繁體中文註解：切換長椅模型的顯示狀態。
      else if (p.mouseX >= 36 && p.mouseX <= 286 && p.mouseY >= 232 && p.mouseY <= 270) window.sceneControls.lamps = !window.sceneControls.lamps; // 繁體中文註解：切換路燈模型的顯示狀態。
      else if (p.mouseX >= 36 && p.mouseX <= 286 && p.mouseY >= 286 && p.mouseY <= 324) resetView(); // 繁體中文註解：按下重設按鈕時恢復預設視角與縮放。
      pointerCanNavigate = false;
      pointerOnScene = !isPanelControl(p.mouseX, p.mouseY);
    } else {
      pointerCanNavigate = true;
      pointerOnScene = true;
    }
    pointerDragged = false; // 繁體中文註解：初始化本次操作的拖曳狀態。
    window.sceneControls.dragging = true; // 繁體中文註解：啟動場景視角拖曳狀態。
    return false; // 繁體中文註解：阻止拖曳時選取頁面文字。
  }; // 繁體中文註解：結束滑鼠按下處理。
  p.mouseDragged = () => { // 繁體中文註解：依照滑鼠拖曳調整斜俯視攝影機角度。
    if (pointerOnScene) { // 繁體中文註解：只有在 3D 場景上按下時才旋轉攝影機。
      if (Math.abs(p.movedX) + Math.abs(p.movedY) > 1) pointerDragged = true; // 繁體中文註解：移動超過門檻後判定為視角拖曳。
      window.sceneControls.yaw += p.movedX * 0.008; // 繁體中文註解：使用水平拖曳改變攝影機水平角度。
      window.sceneControls.elevation = p.constrain(window.sceneControls.elevation + p.movedY * 0.006, -0.55, 0.5); // 繁體中文註解：使用垂直拖曳改變俯視角並限制角度範圍。
    } // 繁體中文註解：結束場景拖曳判斷。
    return false; // 繁體中文註解：避免拖曳操作選取網頁內容。
  }; // 繁體中文註解：結束滑鼠拖曳處理。
  p.mouseReleased = () => { // 繁體中文註解：放開滑鼠時完成標籤點擊或地面導航。
    window.sceneControls.dragging = false; // 繁體中文註解：結束場景視角拖曳狀態。
    if (pointerCanNavigate && !pointerDragged && p.mouseY < p.height - 100 && window.parkGame) window.parkGame.handleClick(p.mouseX, p.mouseY, p.width, p.height); // 繁體中文註解：點擊場景或白色標籤時設定角色導航目的地。
    pointerOnScene = false; // 繁體中文註解：清除目前滑鼠操作的場景狀態。
    pointerCanNavigate = false;
    return false; // 繁體中文註解：阻止放開滑鼠觸發瀏覽器預設事件。
  }; // 繁體中文註解：結束滑鼠放開處理。
  p.mouseWheel = (event) => { // 繁體中文註解：使用滑鼠滾輪縮放正交攝影機。
    window.sceneControls.zoom = p.constrain(window.sceneControls.zoom * (event.deltaY > 0 ? 0.92 : 1.08), 0.72, 1.45); // 繁體中文註解：依滾輪方向調整縮放並限制縮放範圍。
    return false; // 繁體中文註解：避免滾輪同時捲動網頁。
  }; // 繁體中文註解：結束滑鼠滾輪處理。
  p.windowResized = () => { // 繁體中文註解：視窗尺寸改變時同步調整 p5.js 畫布。
    p.resizeCanvas(p.windowWidth, p.windowHeight); // 繁體中文註解：讓介面畫布維持滿版。
  }; // 繁體中文註解：結束視窗尺寸變更處理。
}); // 繁體中文註解：完成 p5.js 實例模式建立並啟動主迴圈。
function isInsidePanel(x, y) { // 繁體中文註解：判斷滑鼠座標是否落在左上角操作面板範圍。
  return x >= 18 && x <= 18 + panelWidth && y >= 18 && y <= 350; // 繁體中文註解：回傳是否命中面板外框範圍。
} // 繁體中文註解：結束面板範圍判斷函式。
function isPanelControl(x, y) {
  return x >= 36 && x <= 286 && (y >= 140 && y <= 178 || y >= 186 && y <= 224 || y >= 232 && y <= 270 || y >= 286 && y <= 324);
}
function resetView() { // 繁體中文註解：恢復攝影機與畫面縮放的預設值。
  window.sceneControls.yaw = 0; // 繁體中文註解：將攝影機水平旋轉角度歸零。
  window.sceneControls.elevation = 0; // 繁體中文註解：將攝影機俯仰角度歸零。
  window.sceneControls.zoom = 1; // 繁體中文註解：將攝影機縮放比例恢復為原始值。
} // 繁體中文註解：結束視角重設函式。
function drawControlPanel(p) { // 繁體中文註解：使用 p5.js 繪製浮島場景控制面板。
  p.noStroke(); // 繁體中文註解：關閉面板和介面圖形的外框。
  p.fill(12, 34, 52, 220); // 繁體中文註解：設定左側控制面板的深藍半透明底色。
  p.rect(18, 18, panelWidth, 332, 18); // 繁體中文註解：繪製左上角圓角控制面板。
  p.fill(158, 232, 224); // 繁體中文註解：設定英文分類標籤的薄荷綠色。
  p.textSize(11); // 繁體中文註解：設定英文分類標籤的文字尺寸。
  p.text("FLOATING PARK  /  3D STUDY", 36, 47); // 繁體中文註解：顯示浮島公園場景分類。
  p.fill(255); // 繁體中文註解：設定主要標題文字為白色。
  p.textSize(22); // 繁體中文註解：設定主要標題文字尺寸。
  p.text("浮島公園", 36, 79); // 繁體中文註解：顯示場景標題。
  p.fill(200, 220, 228); // 繁體中文註解：設定副標文字顏色。
  p.textSize(12); // 繁體中文註解：設定副標文字尺寸。
  p.text("放射城市・四向探索・湖上散步", 36, 101); // 繁體中文註解：簡述中央城市與外圍探索特色。
  p.fill(158, 232, 224); // 繁體中文註解：設定場景物件標籤顏色。
  p.textSize(11); // 繁體中文註解：設定場景物件標籤尺寸。
  p.text("場景元素", 36, 128); // 繁體中文註解：顯示場景物件控制區標題。
  drawToggle(p, "樹木", window.sceneControls.trees, 36, 140); // 繁體中文註解：繪製樹木顯示切換按鈕。
  drawToggle(p, "長椅", window.sceneControls.benches, 36, 186); // 繁體中文註解：繪製長椅顯示切換按鈕。
  drawToggle(p, "路燈", window.sceneControls.lamps, 36, 232); // 繁體中文註解：繪製路燈顯示切換按鈕。
  p.fill(255, 213, 92); // 繁體中文註解：設定視角重設按鈕為明亮黃色。
  p.rect(36, 286, 250, 38, 10); // 繁體中文註解：繪製視角重設圓角按鈕。
  p.fill(33, 48, 57); // 繁體中文註解：設定視角重設文字為深色。
  p.textSize(13); // 繁體中文註解：設定視角重設按鈕文字尺寸。
  p.textAlign(p.CENTER, p.CENTER); // 繁體中文註解：將視角重設按鈕文字置中。
  p.text("重設視角", 161, 305); // 繁體中文註解：顯示視角重設按鈕文字。
  p.textAlign(p.LEFT, p.BASELINE); // 繁體中文註解：將文字對齊還原為靠左基線。
  p.fill(255, 255, 255, 220); // 繁體中文註解：設定操作提示文字顏色。
  p.textSize(11); // 繁體中文註解：設定操作提示文字尺寸。
  p.text("拖曳旋轉・點擊前往・方向鍵移動", p.width - 246, p.height - 24); // 繁體中文註解：提示滑鼠旋轉、點擊導航與鍵盤移動方式。
} // 繁體中文註解：結束控制面板繪製函式。
function drawToggle(p, label, enabled, x, y) { // 繁體中文註解：使用 p5.js 繪製場景物件顯示切換按鈕。
  p.fill(255, 255, 255, 19); // 繁體中文註解：設定切換按鈕底板的半透明底色。
  p.rect(x, y, 250, 38, 10); // 繁體中文註解：繪製物件切換按鈕底板。
  p.fill(255); // 繁體中文註解：設定場景物件名稱為白色。
  p.textSize(13); // 繁體中文註解：設定場景物件名稱的文字尺寸。
  p.text(label, x + 12, y + 24); // 繁體中文註解：顯示樹木、長椅或路燈名稱。
  p.fill(enabled ? p.color(117, 224, 186) : p.color(147, 161, 171)); // 繁體中文註解：依顯示狀態設定切換提示圓點顏色。
  p.circle(x + 230, y + 19, 9); // 繁體中文註解：繪製場景物件的顯示狀態圓點。
  p.fill(enabled ? p.color(186, 239, 218) : p.color(178, 188, 195)); // 繁體中文註解：依顯示狀態設定狀態文字顏色。
  p.textSize(11); // 繁體中文註解：設定顯示狀態文字尺寸。
  p.text(enabled ? "顯示" : "隱藏", x + 187, y + 23); // 繁體中文註解：顯示目前物件的顯示或隱藏狀態。
} // 繁體中文註解：結束場景物件切換按鈕繪製。
