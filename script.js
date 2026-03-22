// DOM Elements
const tabs = document.querySelectorAll('.tab');
const tools = document.querySelectorAll('.tool');

// Tab switching
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.dataset.tab;

        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Show active tool
        tools.forEach(tool => {
            tool.classList.remove('active');
            if (tool.id === tabId) {
                tool.classList.add('active');
            }
        });
    });
});

// Binary Converter
const binaryInput = document.getElementById('binary-input');
const decimalInput = document.getElementById('decimal-input');
const hexInput = document.getElementById('hex-input');
const bitBreakdown = document.getElementById('bit-breakdown');
const bitContainer = document.getElementById('bit-container');
const binaryClear = document.getElementById('binary-clear');

function updateBinaryConverter(source) {
    const binary = binaryInput.value.replace(/[^01]/g, '');
    const decimal = decimalInput.value.replace(/[^0-9]/g, '');
    const hex = hexInput.value.replace(/[^0-9A-Fa-f]/g, '').toUpperCase();

    if (source === 'binary') {
        if (binary) {
            const dec = parseInt(binary, 2);
            decimalInput.value = dec;
            hexInput.value = dec.toString(16).toUpperCase();
            showBitBreakdown(binary);
        } else {
            decimalInput.value = '';
            hexInput.value = '';
            hideBitBreakdown();
        }
    } else if (source === 'decimal') {
        if (decimal) {
            const dec = parseInt(decimal, 10);
            binaryInput.value = dec.toString(2);
            hexInput.value = dec.toString(16).toUpperCase();
            showBitBreakdown(dec.toString(2));
        } else {
            binaryInput.value = '';
            hexInput.value = '';
            hideBitBreakdown();
        }
    } else if (source === 'hex') {
        if (hex) {
            const dec = parseInt(hex, 16);
            binaryInput.value = dec.toString(2);
            decimalInput.value = dec;
            showBitBreakdown(dec.toString(2));
        } else {
            binaryInput.value = '';
            decimalInput.value = '';
            hideBitBreakdown();
        }
    }
}

function showBitBreakdown(binary) {
    bitContainer.innerHTML = '';
    binary.split('').forEach((bit, index) => {
        const power = binary.length - 1 - index;
        const value = parseInt(bit) * Math.pow(2, power);

        const bitItem = document.createElement('div');
        bitItem.className = 'bit-item';

        bitItem.innerHTML = `
            <div class="bit-digit bit-${bit}">${bit}</div>
            <div class="bit-power">2<sup>${power}</sup></div>
            <div class="bit-value">${value}</div>
        `;

        bitContainer.appendChild(bitItem);
    });
    bitBreakdown.style.display = 'block';
}

function hideBitBreakdown() {
    bitBreakdown.style.display = 'none';
}

binaryInput.addEventListener('input', () => updateBinaryConverter('binary'));
decimalInput.addEventListener('input', () => updateBinaryConverter('decimal'));
hexInput.addEventListener('input', () => updateBinaryConverter('hex'));
binaryClear.addEventListener('click', () => {
    binaryInput.value = '';
    decimalInput.value = '';
    hexInput.value = '';
    hideBitBreakdown();
});

// Ohm's Law Calculator
const voltageInput = document.getElementById('voltage-input');
const currentInput = document.getElementById('current-input');
const resistanceInput = document.getElementById('resistance-input');
const powerDisplay = document.getElementById('power-display');
const voltageCircle = document.getElementById('voltage-circle');
const resistanceRect = document.getElementById('resistance-rect');
const currentCircle = document.getElementById('current-circle');
const ohmsClear = document.getElementById('ohms-clear');

function updateOhmsLaw() {
    const V = parseFloat(voltageInput.value) || 0;
    const I = parseFloat(currentInput.value) || 0;
    const R = parseFloat(resistanceInput.value) || 0;

    let power = 0;

    if (V && I) {
        resistanceInput.value = (V / I).toFixed(3);
        power = V * I;
    } else if (V && R) {
        currentInput.value = (V / R).toFixed(3);
        power = V * V / R;
    } else if (I && R) {
        voltageInput.value = (I * R).toFixed(3);
        power = I * I * R;
    }

    powerDisplay.textContent = power ? power.toFixed(3) : '—';

    // Update circuit diagram
    voltageCircle.textContent = V || '?';
    resistanceRect.textContent = R || '?';
    currentCircle.textContent = I || '?';
}

voltageInput.addEventListener('input', updateOhmsLaw);
currentInput.addEventListener('input', updateOhmsLaw);
resistanceInput.addEventListener('input', updateOhmsLaw);
ohmsClear.addEventListener('click', () => {
    voltageInput.value = '';
    currentInput.value = '';
    resistanceInput.value = '';
    powerDisplay.textContent = '—';
    voltageCircle.textContent = '?';
    resistanceRect.textContent = '?';
    currentCircle.textContent = '?';
});

// Unit Converter
const categoryButtons = document.querySelectorAll('.category-btn');
const fromUnit = document.getElementById('from-unit');
const toUnit = document.getElementById('to-unit');
const fromValue = document.getElementById('from-value');
const toValue = document.getElementById('to-value');
const swapUnits = document.getElementById('swap-units');
const conversionResult = document.getElementById('conversion-result');

const conversions = {
    length: {
        meters: { name: 'Meters', toBase: v => v, fromBase: v => v },
        kilometers: { name: 'Kilometers', toBase: v => v * 1000, fromBase: v => v / 1000 },
        centimeters: { name: 'Centimeters', toBase: v => v / 100, fromBase: v => v * 100 },
        millimeters: { name: 'Millimeters', toBase: v => v / 1000, fromBase: v => v * 1000 },
        feet: { name: 'Feet', toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },
        inches: { name: 'Inches', toBase: v => v * 0.0254, fromBase: v => v / 0.0254 },
    },
    weight: {
        kilograms: { name: 'Kilograms', toBase: v => v, fromBase: v => v },
        grams: { name: 'Grams', toBase: v => v / 1000, fromBase: v => v * 1000 },
        pounds: { name: 'Pounds', toBase: v => v * 0.453592, fromBase: v => v / 0.453592 },
        ounces: { name: 'Ounces', toBase: v => v * 0.0283495, fromBase: v => v / 0.0283495 },
    },
    temperature: {
        celsius: { name: 'Celsius', toBase: v => v, fromBase: v => v },
        fahrenheit: { name: 'Fahrenheit', toBase: v => (v - 32) * 5/9, fromBase: v => (v * 9/5) + 32 },
        kelvin: { name: 'Kelvin', toBase: v => v - 273.15, fromBase: v => v + 273.15 },
    },
    frequency: {
        hertz: { name: 'Hertz (Hz)', toBase: v => v, fromBase: v => v },
        kilohertz: { name: 'Kilohertz (kHz)', toBase: v => v * 1000, fromBase: v => v / 1000 },
        megahertz: { name: 'Megahertz (MHz)', toBase: v => v * 1000000, fromBase: v => v / 1000000 },
        gigahertz: { name: 'Gigahertz (GHz)', toBase: v => v * 1000000000, fromBase: v => v / 1000000000 },
    },
    data: {
        bytes: { name: 'Bytes', toBase: v => v, fromBase: v => v },
        kilobytes: { name: 'Kilobytes (KB)', toBase: v => v * 1024, fromBase: v => v / 1024 },
        megabytes: { name: 'Megabytes (MB)', toBase: v => v * 1024 * 1024, fromBase: v => v / (1024 * 1024) },
        gigabytes: { name: 'Gigabytes (GB)', toBase: v => v * 1024 * 1024 * 1024, fromBase: v => v / (1024 * 1024 * 1024) },
    },
};

let currentCategory = 'length';

function updateUnitOptions() {
    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';

    Object.entries(conversions[currentCategory]).forEach(([key, unit]) => {
        const option1 = document.createElement('option');
        option1.value = key;
        option1.textContent = unit.name;
        fromUnit.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = key;
        option2.textContent = unit.name;
        toUnit.appendChild(option2);
    });

    // Set default selections
    const units = Object.keys(conversions[currentCategory]);
    fromUnit.value = units[0];
    toUnit.value = units[1] || units[0];
}

function convertUnits() {
    const value = parseFloat(fromValue.value);
    if (isNaN(value)) {
        toValue.value = '';
        conversionResult.style.display = 'none';
        return;
    }

    const fromUnitKey = fromUnit.value;
    const toUnitKey = toUnit.value;

    const baseValue = conversions[currentCategory][fromUnitKey].toBase(value);
    const convertedValue = conversions[currentCategory][toUnitKey].fromBase(baseValue);

    toValue.value = convertedValue.toFixed(6);

    conversionResult.textContent = `${value} ${conversions[currentCategory][fromUnitKey].name} = ${convertedValue.toFixed(6)} ${conversions[currentCategory][toUnitKey].name}`;
    conversionResult.style.display = 'block';
}

categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        updateUnitOptions();
        fromValue.value = '';
        toValue.value = '';
        conversionResult.style.display = 'none';
    });
});

fromUnit.addEventListener('change', convertUnits);
toUnit.addEventListener('change', convertUnits);
fromValue.addEventListener('input', convertUnits);
toValue.addEventListener('input', () => {
    const value = parseFloat(toValue.value);
    if (isNaN(value)) {
        fromValue.value = '';
        conversionResult.style.display = 'none';
        return;
    }

    const fromUnitKey = fromUnit.value;
    const toUnitKey = toUnit.value;

    const baseValue = conversions[currentCategory][toUnitKey].toBase(value);
    const convertedValue = conversions[currentCategory][fromUnitKey].fromBase(baseValue);

    fromValue.value = convertedValue.toFixed(6);

    conversionResult.textContent = `${convertedValue.toFixed(6)} ${conversions[currentCategory][fromUnitKey].name} = ${value} ${conversions[currentCategory][toUnitKey].name}`;
    conversionResult.style.display = 'block';
});

swapUnits.addEventListener('click', () => {
    const tempUnit = fromUnit.value;
    const tempValue = fromValue.value;
    fromUnit.value = toUnit.value;
    toUnit.value = tempUnit;
    fromValue.value = toValue.value;
    toValue.value = tempValue;
    convertUnits();
});

updateUnitOptions();

// Logic Gate Simulator
const gateButtons = document.querySelectorAll('.gate-btn');
const inputA = document.getElementById('input-a');
const inputB = document.getElementById('input-b');
const inputBContainer = document.getElementById('input-b-container');
const outputDisplay = document.getElementById('output-display');
const gateSymbol = document.getElementById('gate-symbol');
const gateName = document.getElementById('gate-name');
const booleanExpression = document.getElementById('boolean-expression');
const truthTable = document.getElementById('truth-table');
const truthTableTitle = document.getElementById('truth-table-title');

const gates = {
    AND: { symbol: '∧', name: 'AND', compute: (a, b) => a && b, inputs: 2 },
    OR: { symbol: '∨', name: 'OR', compute: (a, b) => a || b, inputs: 2 },
    NOT: { symbol: '¬', name: 'NOT', compute: (a) => !a, inputs: 1 },
    NAND: { symbol: '⊼', name: 'NAND', compute: (a, b) => !(a && b), inputs: 2 },
    NOR: { symbol: '⊽', name: 'NOR', compute: (a, b) => !(a || b), inputs: 2 },
    XOR: { symbol: '⊕', name: 'XOR', compute: (a, b) => a !== b, inputs: 2 },
    XNOR: { symbol: '⊙', name: 'XNOR', compute: (a, b) => a === b, inputs: 2 },
};

let currentGate = 'AND';
let inputAValue = false;
let inputBValue = false;

function updateLogicGate() {
    const gate = gates[currentGate];
    const output = gate.inputs === 1 ? gate.compute(inputAValue) : gate.compute(inputAValue, inputBValue);

    outputDisplay.textContent = output ? '1' : '0';
    outputDisplay.classList.toggle('active', output);

    // Update expression
    if (gate.inputs === 1) {
        booleanExpression.textContent = `Y = ${gate.name}(A) = ${gate.name}(${inputAValue ? '1' : '0'}) = ${output ? '1' : '0'}`;
    } else {
        booleanExpression.textContent = `Y = A ${gate.symbol} B = ${inputAValue ? '1' : '0'} ${gate.symbol} ${inputBValue ? '1' : '0'} = ${output ? '1' : '0'}`;
    }

    updateTruthTable();
}

function updateTruthTable() {
    const gate = gates[currentGate];
    truthTable.innerHTML = '';

    // Header
    const headerRow = document.createElement('tr');
    headerRow.innerHTML = `
        <th>Input A</th>
        ${gate.inputs === 2 ? '<th>Input B</th>' : ''}
        <th>Output</th>
    `;
    truthTable.appendChild(headerRow);

    // Rows
    if (gate.inputs === 1) {
        for (let a = 0; a <= 1; a++) {
            const output = gate.compute(a === 1);
            const row = document.createElement('tr');
            if (a === (inputAValue ? 1 : 0)) row.classList.add('highlight');
            row.innerHTML = `
                <td>${a}</td>
                <td class="${output ? 'output-1' : ''}">${output ? 1 : 0}</td>
            `;
            truthTable.appendChild(row);
        }
    } else {
        for (let a = 0; a <= 1; a++) {
            for (let b = 0; b <= 1; b++) {
                const output = gate.compute(a === 1, b === 1);
                const row = document.createElement('tr');
                if (a === (inputAValue ? 1 : 0) && b === (inputBValue ? 1 : 0)) row.classList.add('highlight');
                row.innerHTML = `
                    <td>${a}</td>
                    <td>${b}</td>
                    <td class="${output ? 'output-1' : ''}">${output ? 1 : 0}</td>
                `;
                truthTable.appendChild(row);
            }
        }
    }
}

gateButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        gateButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentGate = btn.dataset.gate;

        const gate = gates[currentGate];
        gateSymbol.textContent = gate.symbol;
        gateName.textContent = gate.name;
        truthTableTitle.textContent = `Truth Table - ${gate.name} Gate`;

        inputBContainer.style.display = gate.inputs === 2 ? 'block' : 'none';
        updateLogicGate();
    });
});

inputA.addEventListener('click', () => {
    inputAValue = !inputAValue;
    inputA.textContent = inputAValue ? '1' : '0';
    inputA.classList.toggle('active', inputAValue);
    updateLogicGate();
});

inputB.addEventListener('click', () => {
    inputBValue = !inputBValue;
    inputB.textContent = inputBValue ? '1' : '0';
    inputB.classList.toggle('active', inputBValue);
    updateLogicGate();
});

// Resistor Color Code
const colorBands = [
    { name: 'Black', value: 0, color: '#000000', textColor: '#ffffff' },
    { name: 'Brown', value: 1, color: '#8B4513', textColor: '#ffffff' },
    { name: 'Red', value: 2, color: '#FF0000', textColor: '#ffffff' },
    { name: 'Orange', value: 3, color: '#FFA500', textColor: '#000000' },
    { name: 'Yellow', value: 4, color: '#FFFF00', textColor: '#000000' },
    { name: 'Green', value: 5, color: '#008000', textColor: '#ffffff' },
    { name: 'Blue', value: 6, color: '#0000FF', textColor: '#ffffff' },
    { name: 'Violet', value: 7, color: '#8B00FF', textColor: '#ffffff' },
    { name: 'Gray', value: 8, color: '#808080', textColor: '#ffffff' },
    { name: 'White', value: 9, color: '#FFFFFF', textColor: '#000000' },
];

const multipliers = [
    { name: 'Black', value: 1, color: '#000000', textColor: '#ffffff' },
    { name: 'Brown', value: 10, color: '#8B4513', textColor: '#ffffff' },
    { name: 'Red', value: 100, color: '#FF0000', textColor: '#ffffff' },
    { name: 'Orange', value: 1000, color: '#FFA500', textColor: '#000000' },
    { name: 'Yellow', value: 10000, color: '#FFFF00', textColor: '#000000' },
    { name: 'Green', value: 100000, color: '#008000', textColor: '#ffffff' },
    { name: 'Blue', value: 1000000, color: '#0000FF', textColor: '#ffffff' },
    { name: 'Violet', value: 10000000, color: '#8B00FF', textColor: '#ffffff' },
    { name: 'Gold', value: 0.1, color: '#FFD700', textColor: '#000000' },
    { name: 'Silver', value: 0.01, color: '#C0C0C0', textColor: '#000000' },
];

const tolerances = [
    { name: 'Brown', value: '±1%', color: '#8B4513', textColor: '#ffffff' },
    { name: 'Red', value: '±2%', color: '#FF0000', textColor: '#ffffff' },
    { name: 'Gold', value: '±5%', color: '#FFD700', textColor: '#000000' },
    { name: 'Silver', value: '±10%', color: '#C0C0C0', textColor: '#000000' },
    { name: 'None', value: '±20%', color: '#1e293b', textColor: '#64748b' },
];

let selectedBands = {
    band1: colorBands[1], // Brown
    band2: colorBands[0], // Black
    multiplier: multipliers[2], // Red
    tolerance: tolerances[2], // Gold
};

function createColorButtons(container, bands, type) {
    container.innerHTML = '';
    bands.forEach(band => {
        const btn = document.createElement('button');
        btn.className = 'color-btn';
        btn.setAttribute('data-band-name', band.name);
        btn.setAttribute('data-band-type', type);
        btn.style.backgroundColor = band.color;
        btn.style.color = band.textColor;
        btn.innerHTML = `
            <span>${band.name} (${type === 'multiplier' ? '×' + band.value : type === 'tolerance' ? band.value : band.value})</span>
        `;
        // Determine the band key based on container ID
        let bandKey;
        if (container.id === 'band1-buttons') bandKey = 'band1';
        else if (container.id === 'band2-buttons') bandKey = 'band2';
        else if (container.id === 'multiplier-buttons') bandKey = 'multiplier';
        else if (container.id === 'tolerance-buttons') bandKey = 'tolerance';
        
        btn.addEventListener('click', () => selectBand(bandKey, band));
        container.appendChild(btn);
    });
}

function selectBand(type, band) {
    selectedBands[type] = band;
    updateResistor();
    updateSelectedButtons();
}

function updateSelectedButtons() {
    document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('selected'));

    // Select the correct buttons based on selected bands
    const band1Btn = document.querySelector(`#band1-buttons .color-btn[data-band-name="${selectedBands.band1.name}"]`);
    const band2Btn = document.querySelector(`#band2-buttons .color-btn[data-band-name="${selectedBands.band2.name}"]`);
    const multiplierBtn = document.querySelector(`#multiplier-buttons .color-btn[data-band-name="${selectedBands.multiplier.name}"]`);
    const toleranceBtn = document.querySelector(`#tolerance-buttons .color-btn[data-band-name="${selectedBands.tolerance.name}"]`);

    if (band1Btn) band1Btn.classList.add('selected');
    if (band2Btn) band2Btn.classList.add('selected');
    if (multiplierBtn) multiplierBtn.classList.add('selected');
    if (toleranceBtn) toleranceBtn.classList.add('selected');
}

function updateResistor() {
    const { band1, band2, multiplier, tolerance } = selectedBands;

    // Update visual bands
    document.getElementById('band1').style.backgroundColor = band1.color;
    document.getElementById('band2').style.backgroundColor = band2.color;
    document.getElementById('multiplier-band').style.backgroundColor = multiplier.color;
    document.getElementById('tolerance-band').style.backgroundColor = tolerance.color;

    // Calculate resistance
    const baseValue = (band1.value * 10 + band2.value) * multiplier.value;
    let resistance, unit;

    if (baseValue >= 1000000) {
        resistance = (baseValue / 1000000).toFixed(2);
        unit = 'MΩ';
    } else if (baseValue >= 1000) {
        resistance = (baseValue / 1000).toFixed(2);
        unit = 'kΩ';
    } else {
        resistance = baseValue.toFixed(2);
        unit = 'Ω';
    }

    document.getElementById('resistance-value').textContent = `${resistance} ${unit}`;
    document.getElementById('tolerance-value').textContent = tolerance.value + ' Tolerance';
    document.getElementById('calculation-formula').textContent = `(${band1.value} × 10 + ${band2.value}) × ${multiplier.value} = ${resistance} ${unit} ${tolerance.value}`;
}

// Initialize resistor calculator
createColorButtons(document.getElementById('band1-buttons'), colorBands, 'digit');
createColorButtons(document.getElementById('band2-buttons'), colorBands, 'digit');
createColorButtons(document.getElementById('multiplier-buttons'), multipliers, 'multiplier');
createColorButtons(document.getElementById('tolerance-buttons'), tolerances, 'tolerance');
updateResistor();
updateSelectedButtons();

// Initialize everything
updateLogicGate();