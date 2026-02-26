// script.js

// Select DOM elements
const populationInput = document.getElementById('population');
const specificitySlider = document.getElementById('specificity');
const specificityValue = document.getElementById('specificity-value');
const prevalenceSlider = document.getElementById('prevalence');
const prevalenceValue = document.getElementById('prevalence-value');
const calculateButton = document.getElementById('Bereken');
const exampleButton = document.getElementById('Voorbeeld'); // Voeg een voorbeeld-knop toe
const resultContainer = document.getElementById('result');
const ppvResult = document.getElementById('ppv-result');
const truePositivesResult = document.getElementById('true-positives');
const falsePositivesResult = document.getElementById('false-positives');


// Welcome screen elements
const welcomeScreen = document.getElementById('welcome-screen');
const mainContent = document.getElementById('main-content');
const startButton = document.getElementById('start-button');

// Handle welcome screen
startButton.addEventListener('click', () => {
  welcomeScreen.style.display = 'none';
  mainContent.style.display = 'block';
});

// Update slider display values
specificitySlider.addEventListener('input', () => {
  specificityValue.textContent = specificitySlider.value;
});

prevalenceSlider.addEventListener('input', () => {
  prevalenceValue.textContent = prevalenceSlider.value;
});

// Perform calculations on button click
calculateButton.addEventListener('click', () => {
  const population = parseInt(populationInput.value);
  const specificity = parseFloat(specificitySlider.value) / 100;
  const prevalence = parseFloat(prevalenceSlider.value) / 100;
  const sensitivity = 0.9; // Assuming fixed sensitivity of 90%

  if (population > 0) {
    const { ppv, truePositives, falsePositives } = calculatePPV(population, prevalence, sensitivity, specificity);

    // Update results
    ppvResult.textContent = (ppv * 100).toFixed(2);
    truePositivesResult.textContent = truePositives;
    falsePositivesResult.textContent = falsePositives;

    // Show results
    resultContainer.style.display = 'block';
  } else {
    alert('Voer een geldige populatiegrootte in.');
  }
});

// Stel voorbeeldwaarden in op knopklik
exampleButton.addEventListener('click', () => {
  // Voorbeeldwaarden instellen
  populationInput.value = 300000;
  specificitySlider.value = 32;
  specificityValue.textContent = 32;
  prevalenceSlider.value = 16;
  prevalenceValue.textContent = 16;

  // Optioneel: voer de berekening direct uit
 // calculateButton.click();
});



// === DEFENSIE DRONE TARGETING MENU ===
const defenseButton = document.getElementById('defense-button');
const defenseContent = document.getElementById('defense-content');
const defenseBackToStart = document.getElementById('defense-back-to-start');
const defenseStepLabel = document.getElementById('defense-step-label');
const defenseProgress = document.getElementById('defense-progress');
const defenseToCalculator = document.getElementById('defense-to-calculator');
const defenseToStart = document.getElementById('defense-to-start');

const TOTAL_DEFENSE_STEPS = 6;
let currentDefenseStep = 1;

// Open defensie menu
defenseButton.addEventListener('click', () => {
  welcomeScreen.style.display = 'none';
  defenseContent.style.display = 'block';
  showDefenseStep(1);
});

// Terug naar welkomstscherm
defenseBackToStart.addEventListener('click', () => {
  defenseContent.style.display = 'none';
  welcomeScreen.style.display = 'block';
});

// Naar de calculator (vanuit stap 6)
defenseToCalculator.addEventListener('click', () => {
  defenseContent.style.display = 'none';
  mainContent.style.display = 'block';
  // Pre-fill met drone voorbeeld
  populationInput.value = 1000000;
  specificitySlider.value = 99;
  specificityValue.textContent = 99;
  prevalenceSlider.value = 0.01;
  prevalenceValue.textContent = 0.01;
});

// Terug naar start (vanuit stap 6)
defenseToStart.addEventListener('click', () => {
  defenseContent.style.display = 'none';
  welcomeScreen.style.display = 'block';
});

// Stap navigatie
function showDefenseStep(stepNumber) {
  currentDefenseStep = stepNumber;

  // Verberg alle stappen
  for (let i = 1; i <= TOTAL_DEFENSE_STEPS; i++) {
    document.getElementById('defense-step-' + i).style.display = 'none';
  }

  // Toon huidige stap
  document.getElementById('defense-step-' + stepNumber).style.display = 'block';

  // Update voortgangsbalk
  defenseStepLabel.textContent = 'Stap ' + stepNumber + ' van ' + TOTAL_DEFENSE_STEPS;
  defenseProgress.style.width = ((stepNumber / TOTAL_DEFENSE_STEPS) * 100) + '%';

  // Scroll naar boven
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event delegation voor volgende/vorige knoppen
defenseContent.addEventListener('click', (e) => {
  if (e.target.classList.contains('defense-next-button') && e.target.dataset.next) {
    showDefenseStep(parseInt(e.target.dataset.next));
  }
  if (e.target.classList.contains('defense-prev-button') && e.target.dataset.prev) {
    showDefenseStep(parseInt(e.target.dataset.prev));
  }
});


// Calculate PPV and totals
function calculatePPV(population, prevalence, sensitivity, specificity) {
  const trueCases = population * prevalence; // True cases in population
  const truePositives = Math.round(sensitivity * trueCases);
  const falsePositives = Math.round((1 - specificity) * (population - trueCases));
  const ppv = truePositives / (truePositives + falsePositives);

  return {
    ppv: ppv || 0,
    truePositives: truePositives || 0,
    falsePositives: falsePositives || 0,
  };
}


