// =====================
//  ThermoShift Generator (v2.1)
//  Палитры Hama / Perler / Artkal
//  Легенда цветов + количество бусин
//  Стиль: default / anime / purple
// =====================

let originalImage = null;

window.addEventListener("DOMContentLoaded", () => {
    const imageInput          = document.getElementById("imageInput");
    const imageInfo           = document.getElementById("imageInfo");
    const gridSizeSelect      = document.getElementById("gridSize");
    const stylePresetSelect   = document.getElementById("stylePreset");
    const paletteSelect       = document.getElementById("paletteSelect");

    const generateBtn         = document.getElementById("generateBtn");
    const downloadPngBtn      = document.getElementById("downloadPngBtn");
    const downloadPdfBtn      = document.getElementById("downloadPdfBtn");

    const previewCanvas       = document.getElementById("previewCanvas");
    const previewPlaceholder  = document.getElementById("previewPlaceholder");
    const gridInfo            = document.getElementById("gridInfo");
    const legend              = document.getElementById("legend");

    const sourceCanvas        = document.getElementById("sourceCanvas");

    const previewCtx          = previewCanvas.getContext("2d");
    const sourceCtx           = sourceCanvas.getContext("2d");

    let lastGridSize = null;

    // Загрузка изображения
    imageInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                originalImage = img;
                imageInfo.textContent =
                    `Загружено изображение: ${file.name} (${img.width}?${img.height})`;
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    });

    // Генерация схемы
    generateBtn.addEventListener("click", () => {
        if (!originalImage) {
            alert("Сначала загрузи изображение.");
            return;
        }

        const gridSize   = parseInt(gridSizeSelect.value, 10);
        const stylePreset = stylePresetSelect.value;
        const paletteName = paletteSelect.value;

        generateMosaic({
            originalImage,
            gridSize,
            stylePreset,
            paletteName,
            sourceCanvas,
            sourceCtx,
            previewCanvas,
            previewCtx,
            previewPlaceholder,
            gridInfo,
            legend
        });

        lastGridSize = gridSize;
        downloadPngBtn.disabled = false;
        downloadPdfBtn.disabled = false;
    });

    // PNG экспорт
    downloadPngBtn.addEventListener("click", () => {
        const dataUrl = previewCanvas.toDataURL("image/png");
        const link = document.createElement("a");
        const size = lastGridSize ? `${lastGridSize}x${lastGridSize}` : "grid";
        link.href = dataUrl;
        link.download = `thermoshift_${size}.png`;
        link.click();
    });

    // PDF экспорт
    downloadPdfBtn.addEventListener("click", () => {
        if (!window.jspdf || !window.jspdf.jsPDF) {
            alert("jsPDF не загружен.");
            return;
        }
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF();
        const imgData = previewCanvas.toDataURL("image/jpeg", 0.95);

        pdf.addImage(imgData, "JPEG", 10, 20, 180, 180);
        pdf.save("thermoshift_scheme.pdf");
    });
});


// =====================
//  ГЕНЕРАЦИЯ МОЗАИКИ
// =====================

function generateMosaic(options) {
    const {
        originalImage,
        gridSize,
        stylePreset,
        paletteName,
        sourceCanvas,
        sourceCtx,
        previewCanvas,
        previewCtx,
        previewPlaceholder,
        gridInfo,
        legend
    } = options;

    // Выбор палитры
    const palette = PALETTES[paletteName];
    if (!palette) {
        alert("Ошибка палитры!");
        return;
    }

    // Уменьшение изображения в внутренний канвас
    sourceCanvas.width  = gridSize;
    sourceCanvas.height = gridSize;

    sourceCtx.clearRect(0, 0, gridSize, gridSize);
    sourceCtx.drawImage(originalImage, 0, 0, gridSize, gridSize);

    const imageData = sourceCtx.getImageData(0, 0, gridSize, gridSize);
    const data = imageData.data;

    // Канвас предпросмотра
    const previewSize = 512;
    previewCanvas.width  = previewSize;
    previewCanvas.height = previewSize;

    const cellSize = previewSize / gridSize;

    // Счётчик использования каждого цвета
    let colorCount = {};
    palette.forEach(p => {
        colorCount[p.hex] = 0;
    });

    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);

    // Основной рендер
    for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
            const idx = (y * gridSize + x) * 4;
            let r = data[idx];
            let g = data[idx + 1];
            let b = data[idx + 2];

            // Применение стиля
            const styled = applyStylePresetToPixel(r, g, b, stylePreset);
            r = styled.r;
            g = styled.g;
            b = styled.b;

            // Подбор цвета под палитру
            const mapped = mapColorToPaletteDetailed(r, g, b, palette);

            // Рисуем "бусину"
            previewCtx.fillStyle = mapped.hex;
            previewCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);

            // Счётчик бусин
            colorCount[mapped.hex]++;
        }
    }

    // Сетка
    previewCtx.strokeStyle = "rgba(255,255,255,0.12)";
    previewCtx.lineWidth = 1;
    for (let i = 0; i <= gridSize; i++) {
        const p = i * cellSize + 0.5;

        previewCtx.beginPath();
        previewCtx.moveTo(p, 0);
        previewCtx.lineTo(p, previewSize);
        previewCtx.stroke();

        previewCtx.beginPath();
        previewCtx.moveTo(0, p);
        previewCtx.lineTo(previewSize, p);
        previewCtx.stroke();
    }

    if (previewPlaceholder) {
        previewPlaceholder.style.display = "none";
    }

    // Инфо по сетке
    gridInfo.textContent =
        `Сетка: ${gridSize}?${gridSize}. Всего клеток: ${gridSize * gridSize}. Палитра: ${paletteName.toUpperCase()}, стиль: ${stylePreset}.`;

    // Легенда
    renderLegend(legend, colorCount, palette);
}


// =====================
//  СТИЛИ ПИКСЕЛЕЙ
// =====================

function clamp255(v) {
    return Math.max(0, Math.min(255, v));
}

// Простая стилизация под пресеты
function applyStylePresetToPixel(r, g, b, preset) {
    if (preset === "anime") {
        // Немного повышаем яркость и контраст - "анимешный" вид
        r = clamp255(r * 1.10 + 8);
        g = clamp255(g * 1.10 + 8);
        b = clamp255(b * 1.10 + 8);

        // Лёгкий контраст
        r = clamp255((r - 128) * 1.05 + 128);
        g = clamp255((g - 128) * 1.05 + 128);
        b = clamp255((b - 128) * 1.05 + 128);
    } else if (preset === "purple") {
        // Фиолетовый акцент: усиливаем красный+синий, слегка режем зелёный
        r = clamp255(r * 1.05 + 10);
        g = clamp255(g * 0.90);
        b = clamp255(b * 1.10 + 15);
    } else {
        // default - без изменений
    }

    return { r, g, b };
}


// =====================
//  ЦВЕТА И ПАЛИТРА
// =====================

// Точное сопоставление цвета
function mapColorToPaletteDetailed(r, g, b, palette) {
    let best = palette[0];
    let bestDist = Infinity;

    for (const p of palette) {
        const rgb = hexToRgb(p.hex);
        const dr = r - rgb.r;
        const dg = g - rgb.g;
        const db = b - rgb.b;

        const dist = dr * dr + dg * dg + db * db;
        if (dist < bestDist) {
            bestDist = dist;
            best = p;
        }
    }
    return best;
}

// HEX ? RGB
function hexToRgb(hex) {
    const n = parseInt(hex.replace("#", ""), 16);
    return {
        r: (n >> 16) & 255,
        g: (n >> 8) & 255,
        b: n & 255
    };
}


// =====================
//  ЛЕГЕНДА (цвет + количество)
// =====================

function renderLegend(container, counter, palette) {
    container.innerHTML = "";

    const sorted = [...palette].sort((a, b) => counter[b.hex] - counter[a.hex]);

    for (const p of sorted) {
        const count = counter[p.hex];
        if (!count || count <= 0) continue;

        const item = document.createElement("div");
        item.className = "legend-item";

        item.innerHTML = `
            <div class="legend-color" style="background:${p.hex};"></div>
            <span>${p.name}</span>
            <span style="margin-left:auto; opacity:0.7;">${count} шт.</span>
        `;

        container.appendChild(item);
    }
}
