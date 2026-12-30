document.addEventListener('DOMContentLoaded', () => {
  const KG_PER_LB = 0.45359237;
  const M3_PER_FT3 = 0.028316846592;
  const METERS = { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048 };

  const DENSITY = { 'kg/m³': 1, 'lb/ft³': KG_PER_LB / M3_PER_FT3 };
  // Gjelder bare det som vises. Beregningen bruker målet slik det ble skrevet.
  const SHOWN_DECIMALS = { mm: 1, cm: 3, m: 4, in: 3, ft: 4, 'kg/m³': 1, 'lb/ft³': 2 };

  // {whole} og {decimal} erstattes med to entydige skrivemåter for tallet.
  const MESSAGES = {
    no: ['Uklart tall. Skriv {whole} for tusen, eller {decimal} som desimaltall.', 'Skriv et tall større enn null, uten mellomrom.'],
    en: ['Unclear number. Enter {whole} for thousands, or {decimal} as a decimal.', 'Enter a number greater than zero, without spaces.'],
    sv: ['Otydligt tal. Skriv {whole} för tusental, eller {decimal} som decimaltal.', 'Skriv ett tal större än noll, utan mellanslag.'],
    da: ['Uklart tal. Skriv {whole} for tusinder, eller {decimal} som decimaltal.', 'Skriv et tal større end nul, uden mellemrum.'],
    de: ['Unklare Zahl. Geben Sie {whole} für Tausend oder {decimal} als Dezimalzahl ein.', 'Geben Sie eine Zahl größer als null ohne Leerzeichen ein.'],
    fi: ['Epäselvä luku. Kirjoita {whole} tuhansina tai {decimal} desimaalilukuna.', 'Kirjoita nollaa suurempi luku ilman välilyöntejä.'],
    pl: ['Niejasna liczba. Wpisz {whole} dla tysięcy lub {decimal} jako liczbę dziesiętną.', 'Wpisz liczbę większą od zera, bez spacji.'],
    nl: ['Onduidelijk getal. Voer {whole} in voor duizendtallen of {decimal} als decimaal getal.', 'Voer een getal groter dan nul in, zonder spaties.']
  };
  const LANGUAGE = (document.documentElement.lang || 'en').slice(0, 2);
  const [AMBIGUOUS_MESSAGE, INVALID_MESSAGE] = MESSAGES[LANGUAGE] || MESSAGES.en;
  const DECIMAL_SEPARATOR = MESSAGES[LANGUAGE] && LANGUAGE !== 'en' ? ',' : '.';

  // 1.000 kan bety både tusen og én. I meter er tre desimaler vanlig, og i
  // tommer, fot og lb/ft³ er språkets eget desimaltegn entydig nok.
  const isAmbiguous = (text, unit) => {
    if (!/^[1-9]\d{0,2}[.,]\d{3}$/.test(text) || unit === 'm') return false;
    if (unit === 'in' || unit === 'ft' || unit === 'lb/ft³') return !text.includes(DECIMAL_SEPARATOR);
    return true;
  };

  const ambiguousMessage = (text, unit) => {
    const [whole, fraction] = text.split(/[.,]/);
    let decimal = whole + DECIMAL_SEPARATOR + (fraction.replace(/0+$/, '') || '0');
    if (isAmbiguous(decimal, unit)) decimal += '0';
    return AMBIGUOUS_MESSAGE.replace('{whole}', whole + fraction).replace('{decimal}', decimal);
  };

  document.querySelectorAll('[data-weight-calculator]').forEach((calculator) => {
    const shape = calculator.querySelector('[name="shape"]');
    const unitSystem = calculator.querySelector('[name="unitSystem"]');
    const dimensionUnit = calculator.querySelector('[name="dimensionUnit"]');
    const weightUnit = calculator.querySelector('[name="weightUnit"]');
    const density = calculator.querySelector('[name="density"]');
    const value = calculator.querySelector('[data-result-value]');
    const detail = calculator.querySelector('[data-result-detail]');
    const secondary = calculator.querySelector('[data-result-secondary]');
    const rectangleFields = calculator.querySelector('[data-shape-fields="rectangle"]');
    const coreFields = calculator.querySelector('[data-shape-fields="core"]');
    const dimensionUnitLabels = calculator.querySelectorAll('[data-dimension-unit]');
    const densityUnitLabel = calculator.querySelector('[data-density-unit]');

    let previousDimensionUnit = dimensionUnit.value;

    // Tekst brukeren har skrevet som er uklar. Avvisningen gjelder til teksten
    // endres, også etter enhetsbytte. Tall siden selv skriver, vurderes ikke.
    const rejected = new Set();

    const unitFor = (input) => input === density ? densityUnitLabel.textContent : dimensionUnit.value;

    const judge = (input) => {
      if (isAmbiguous(input.value.trim(), unitFor(input))) rejected.add(input);
      else rejected.delete(input);
    };

    // Målet slik brukeren skrev det, så lenge feltet bare er regnet om av siden.
    const originals = new Map();

    // Gir null når teksten ikke er et entydig tall større enn null.
    const numberValue = (input) => {
      const text = input.value.trim();
      if (rejected.has(input) || !/^(\d+([.,]\d*)?|[.,]\d+)$/.test(text)) return null;
      const parsed = Number(text.replace(',', '.'));
      return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
    };

    const originalOf = (input, unit) => {
      const original = originals.get(input);
      if (original && original.shown === input.value) return original;
      const number = numberValue(input);
      return number === null ? null : { number, unit, text: input.value };
    };

    // Verdien i meter eller kg/m³, uten avrunding.
    const exactValue = (input, factors) => {
      const original = originalOf(input, unitFor(input));
      return original && original.number * factors[original.unit];
    };

    const convert = (input, fromUnit, toUnit, factors) => {
      const original = originalOf(input, fromUnit);
      if (original === null) return;
      input.value = toUnit === original.unit
        ? original.text
        : String(Number((original.number * factors[original.unit] / factors[toUnit])
          .toFixed(SHOWN_DECIMALS[toUnit]))).replace('.', DECIMAL_SEPARATOR);
      originals.set(input, { ...original, shown: input.value });
    };

    const errorElement = (input) => {
      const id = input.id + '-error';
      let element = document.getElementById(id);
      if (!element) {
        element = document.createElement('span');
        element.id = id;
        element.className = 'calculator-error';
        element.setAttribute('role', 'alert');
        input.insertAdjacentElement('afterend', element);
        input.setAttribute('aria-describedby', id);
      }
      return element;
    };

    const updateError = (input, show) => {
      const invalid = originalOf(input, unitFor(input)) === null;
      if (invalid && !show) return;
      if (!invalid && !document.getElementById(input.id + '-error')) return;
      input.setAttribute('aria-invalid', String(invalid));
      errorElement(input).textContent = !invalid ? ''
        : rejected.has(input) ? ambiguousMessage(input.value.trim(), unitFor(input))
          : INVALID_MESSAGE;
    };

    const format = (number, maximumFractionDigits = 2) =>
      new Intl.NumberFormat(document.documentElement.lang || 'en', {
        maximumFractionDigits
      }).format(number);

    const dimensionInputs = () => Array.from(calculator.querySelectorAll('[data-dimension-input]'));

    const convertDimensionValues = (fromUnit, toUnit) => {
      if (!METERS[fromUnit] || !METERS[toUnit] || fromUnit === toUnit) return;
      dimensionInputs().forEach((input) => convert(input, fromUnit, toUnit, METERS));
    };

    const setSystem = (system, convertValues = true) => {
      const oldDimensionUnit = previousDimensionUnit;
      const newDimensionUnit = system === 'imperial' ? 'in' : 'mm';

      if (convertValues) {
        convertDimensionValues(oldDimensionUnit, newDimensionUnit);
        convert(density, unitFor(density), system === 'imperial' ? 'lb/ft³' : 'kg/m³', DENSITY);
      }

      dimensionUnit.innerHTML = system === 'imperial'
        ? '<option value="in">in</option><option value="ft">ft</option>'
        : '<option value="mm">mm</option><option value="cm">cm</option><option value="m">m</option>';
      dimensionUnit.value = newDimensionUnit;
      previousDimensionUnit = newDimensionUnit;
      densityUnitLabel.textContent = system === 'imperial' ? 'lb/ft³' : 'kg/m³';
      dimensionUnitLabels.forEach((label) => { label.textContent = newDimensionUnit; });
    };

    const updateShape = () => {
      const isCore = shape.value === 'core';
      rectangleFields.hidden = isCore;
      coreFields.hidden = !isCore;
    };

    const calculate = (trackInteraction = false) => {
      const activeFields = shape.value === 'core' ? coreFields : rectangleFields;
      const activeInputs = [...activeFields.querySelectorAll('[data-dimension-input]'), density];
      if (activeInputs.some((input) => originalOf(input, unitFor(input)) === null)) {
        clearTimeout(calculator._trackTimer);
        value.textContent = '–';
        detail.textContent = '';
        secondary.textContent = '';
        return;
      }

      let volumeM3 = 0;

      if (shape.value === 'core') {
        const diameter = exactValue(calculator.querySelector('[name="diameter"]'), METERS);
        const depth = exactValue(calculator.querySelector('[name="depth"]'), METERS);
        volumeM3 = Math.PI * Math.pow(diameter / 2, 2) * depth;
      } else {
        const length = exactValue(calculator.querySelector('[name="length"]'), METERS);
        const width = exactValue(calculator.querySelector('[name="width"]'), METERS);
        const thickness = exactValue(calculator.querySelector('[name="thickness"]'), METERS);
        volumeM3 = length * width * thickness;
      }

      const densityKgM3 = exactValue(density, DENSITY);
      const kg = volumeM3 * densityKgM3;
      const lb = kg / KG_PER_LB;
      const mainIsLb = weightUnit.value === 'lb';
      const mainWeight = mainIsLb ? lb : kg;
      const otherWeight = mainIsLb ? kg : lb;
      const otherUnit = mainIsLb ? 'kg' : 'lb';
      const volume = unitSystem.value === 'imperial' ? volumeM3 / M3_PER_FT3 : volumeM3;
      const volumeUnit = unitSystem.value === 'imperial' ? 'ft³' : 'm³';

      value.textContent = format(mainWeight, mainWeight < 100 ? 1 : 0) + ' ' + weightUnit.value;
      detail.textContent = format(volume, volume < 10 ? 3 : 2) + ' ' + volumeUnit;
      secondary.textContent = format(otherWeight, otherWeight < 100 ? 1 : 0) + ' ' + otherUnit;

      if (trackInteraction && typeof window.ccTrack === 'function') {
        clearTimeout(calculator._trackTimer);
        calculator._trackTimer = setTimeout(() => {
          window.ccTrack('web_weight_calculation', {
            tool: 'concrete_weight',
            shape: shape.value,
            input_system: unitSystem.value,
            output_unit: weightUnit.value
          });
        }, 900);
      }
    };

    shape.addEventListener('change', () => {
      updateShape();
      calculate(true);
    });

    unitSystem.addEventListener('change', () => {
      setSystem(unitSystem.value, true);
      calculate(true);
    });

    dimensionUnit.addEventListener('change', () => {
      const next = dimensionUnit.value;
      convertDimensionValues(previousDimensionUnit, next);
      previousDimensionUnit = next;
      dimensionUnitLabels.forEach((label) => { label.textContent = next; });
      calculate(true);
    });

    weightUnit.addEventListener('change', () => calculate(true));
    [...dimensionInputs(), density].forEach((input) => {
      input.addEventListener('input', () => {
        originals.delete(input);
        judge(input);
        updateError(input, input.getAttribute('aria-invalid') === 'true');
        calculate(true);
      });
      // Meldingen vises når feltet forlates, ikke midt i inntastingen.
      input.addEventListener('change', () => updateError(input, true));
    });

    updateShape();
    setSystem(unitSystem.value, false);
    // Nettleseren kan ha fylt inn tidligere tekst når siden åpnes på nytt.
    [...dimensionInputs(), density].forEach((input) => {
      judge(input);
      updateError(input, true);
    });
    calculate(false);
  });
});
