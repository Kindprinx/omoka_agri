// Main Application Controller
import { KENYAN_COUNTIES, FARM_TYPES, WATER_SOURCES, EXPERIENCE_LEVELS, GOALS } from './utils/constants.js';
import {
  validateStep1,
  validateStep2,
  validateStep3,
  validateStep4,
  validateStep5,
  validateAllSteps,
  formatCurrency
} from './utils/validation.js';

// Application State
const state = {
  currentScreen: 'landing',  // 'landing' | 'form' | 'submission'
  currentStep: 1,             // 1-5
  formData: {
    fullName: '',
    email: '',
    phone: '',
    county: '',
    subCounty: '',
    farmType: '',
    interest: '',
    landSize: '',
    budget: '50000',
    waterSource: '',
    experience: '',
    currentSituation: '',
    goal: '',
    notes: ''
  },
  errors: {}
};

// Screen Elements
const screens = {
  landing: document.getElementById('landing-screen'),
  form: document.getElementById('form-screen'),
  submission: document.getElementById('submission-screen')
};

// Buttons
const startBtn = document.getElementById('start-btn');
const backBtn = document.getElementById('back-btn');
const nextBtn = document.getElementById('next-btn');
const retryBtn = document.getElementById('retry-btn');
const resetBtn = document.getElementById('reset-btn');

// Step Validation Functions
const validators = {
  1: validateStep1,
  2: validateStep2,
  3: validateStep3,
  4: validateStep4,
  5: validateStep5
};

// Initialize App
function init() {
  setupEventListeners();
  showScreen('landing');
}

function setupEventListeners() {
  startBtn.addEventListener('click', () => {
    showScreen('form');
    renderForm();
  });

  backBtn.addEventListener('click', () => {
    if (state.currentStep > 1) {
      state.currentStep--;
      renderForm();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (validateCurrentStep()) {
      if (state.currentStep < 5) {
        state.currentStep++;
        renderForm();
      } else {
        submitForm();
      }
    }
  });

  retryBtn.addEventListener('click', () => {
    showScreen('form');
  });

  resetBtn.addEventListener('click', (e) => {
    e.preventDefault();
    state.currentStep = 1;
    state.formData = {
      fullName: '',
      email: '',
      phone: '',
      county: '',
      subCounty: '',
      farmType: '',
      interest: '',
      landSize: '',
      budget: '50000',
      waterSource: '',
      experience: '',
      currentSituation: '',
      goal: '',
      notes: ''
    };
    showScreen('form');
    renderForm();
  });
}

function showScreen(screenName) {
  state.currentScreen = screenName;
  Object.keys(screens).forEach(key => {
    screens[key].classList.toggle('hidden', key !== screenName);
  });
}

function validateCurrentStep() {
  const validator = validators[state.currentStep];
  state.errors = validator(state.formData);

  if (Object.keys(state.errors).length > 0) {
    renderForm(); // Re-render to show errors
    return false;
  }

  return true;
}

function renderForm() {
  renderProgressBar();
  renderCurrentStep();
  updateNavigationButtons();
}

function renderProgressBar() {
  const progressBar = document.getElementById('progress-bar');
  const steps = ['Profile', 'Farm', 'Resources', 'Experience', 'Goals'];

  progressBar.innerHTML = steps.map((label, index) => {
    const stepNum = index + 1;
    const isActive = stepNum === state.currentStep;
    const isCompleted = stepNum < state.currentStep;
    const className = isActive ? 'active' : (isCompleted ? 'completed' : '');

    return `
      <div class="progress-step ${className}">
        <div class="progress-step-dot">${stepNum}</div>
        <div class="progress-step-label">${label}</div>
      </div>
    `;
  }).join('');
}

function renderCurrentStep() {
  const container = document.getElementById('form-steps-container');

  switch (state.currentStep) {
    case 1:
      container.innerHTML = renderStep1();
      break;
    case 2:
      container.innerHTML = renderStep2();
      break;
    case 3:
      container.innerHTML = renderStep3();
      break;
    case 4:
      container.innerHTML = renderStep4();
      break;
    case 5:
      container.innerHTML = renderStep5();
      break;
  }

  attachStepEventListeners();
}

function renderStep1() {
  return `
    <div>
      <h3 style="margin-bottom: 0.5rem;">Tell Us About You</h3>
      <p class="text-muted" style="margin-bottom: 2rem;">We'll address your report to you personally</p>
      
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input type="text" name="fullName" class="form-input ${state.errors.fullName ? 'error' : ''}" 
               placeholder="e.g. Jane Wambui Mwangi" value="${state.formData.fullName}">
        ${state.errors.fullName ? `<span class="form-error">${state.errors.fullName}</span>` : ''}
        <span class="form-helper">We'll address your report to you personally</span>
      </div>
      
      <div class="form-group">
        <label class="form-label">Email Address</label>
        <input type="email" name="email" class="form-input ${state.errors.email ? 'error' : ''}" 
               placeholder="jane@example.com" value="${state.formData.email}">
        ${state.errors.email ? `<span class="form-error">${state.errors.email}</span>` : ''}
        <span class="form-helper">Your feasibility report will be sent here</span>
      </div>
      
      <div class="form-group">
        <label class="form-label">Phone Number (Optional)</label>
        <input type="tel" name="phone" class="form-input" 
               placeholder="+254 7XX XXX XXX" value="${state.formData.phone}">
        <span class="form-helper">Optional — for follow-up consultation</span>
      </div>
    </div>
  `;
}

function renderStep2() {
  return `
    <div>
      <h3 style="margin-bottom: 0.5rem;">Your Farm Location</h3>
      <p class="text-muted" style="margin-bottom: 2rem;">This helps us provide location-specific recommendations</p>
      
      <div class="form-group">
        <label class="form-label">County</label>
        <select name="county" class="form-select ${state.errors.county ? 'error' : ''}">
          <option value="">Select your county</option>
          ${KENYAN_COUNTIES.map(county => `
            <option value="${county}" ${state.formData.county === county ? 'selected' : ''}>${county}</option>
          `).join('')}
        </select>
        ${state.errors.county ? `<span class="form-error">${state.errors.county}</span>` : ''}
        <span class="form-helper">Used to fetch real-time weather data for your area</span>
      </div>
      
      <div class="form-group">
        <label class="form-label">Sub-County / Area</label>
        <input type="text" name="subCounty" class="form-input ${state.errors.subCounty ? 'error' : ''}" 
               placeholder="e.g. Kikuyu, Athi River, Kericho Town" value="${state.formData.subCounty}">
        ${state.errors.subCounty ? `<span class="form-error">${state.errors.subCounty}</span>` : ''}
        <span class="form-helper">Be as specific as possible for better accuracy</span>
      </div>
      
      <div class="form-group">
        <label class="form-label">Farm Type</label>
        ${state.errors.farmType ? `<span class="form-error">${state.errors.farmType}</span>` : ''}
        <div class="radio-card-group" style="grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));">
          ${Object.entries(FARM_TYPES).map(([key, type]) => `
            <label class="radio-card">
              <input type="radio" name="farmType" value="${key}" ${state.formData.farmType === key ? 'checked' : ''}>
              <div class="radio-card-content">
                <div class="radio-card-icon">${type.icon}</div>
                <div class="radio-card-title">${type.label}</div>
                <div class="radio-card-subtitle">${type.description}</div>
              </div>
            </label>
          `).join('')}
        </div>
      </div>
      
      <div class="form-group">
        <label class="form-label">Specific Interest</label>
        <input type="text" name="interest" class="form-input" 
               placeholder="${state.formData.farmType === 'crops' ? 'e.g. Tomatoes, Maize, Capsicum, Kale' : state.formData.farmType === 'livestock' ? 'e.g. Broiler chickens, Dairy cows, Goats' : 'e.g. Kale + Kienyeji chickens'}" 
               value="${state.formData.interest}">
        <span class="form-helper">Not sure? Leave it blank and we'll recommend the best option.</span>
      </div>
    </div>
  `;
}

function renderStep3() {
  return `
    <div>
      <h3 style="margin-bottom: 0.5rem;">Your Resources</h3>
      <p class="text-muted" style="margin-bottom: 2rem;">Tell us about your available capital and land</p>
      
      <div class="form-group">
        <label class="form-label">Land Size (Acres)</label>
        <input type="number" name="landSize" class="form-input ${state.errors.landSize ? 'error' : ''}" 
               placeholder="e.g. 1.5" step="0.1" min="0.1" value="${state.formData.landSize}">
        ${state.errors.landSize ? `<span class="form-error">${state.errors.landSize}</span>` : ''}
        <span class="form-helper">Don't have land yet? Enter your target size.</span>
      </div>
      
      <div class="form-group">
        <label class="form-label">Available Budget</label>
        <div style="font-size: 1.5rem; font-family: var(--font-mono); color: var(--harvest); margin-bottom: 1rem;" id="budget-display">
          ${formatCurrency(state.formData.budget)}
        </div>
        <input type="range" name="budget" class="form-input" 
               min="5000" max="500000" step="5000" value="${state.formData.budget}" 
               style="width: 100%; height: 8px; border-radius: 4px; background: linear-gradient(to right, var(--harvest) 0%, var(--harvest) ${((state.formData.budget - 5000) / (500000 - 5000)) * 100}%, var(--earth) ${((state.formData.budget - 5000) / (500000 - 5000)) * 100}%, var(--earth) 100%); border: none; cursor: pointer;">
        ${state.errors.budget ? `<span class="form-error">${state.errors.budget}</span>` : ''}
        <span class="form-helper">This is your total investment budget, not monthly income.</span>
      </div>
      
      <div class="form-group">
        <label class="form-label">Water Source</label>
        ${state.errors.waterSource ? `<span class="form-error">${state.errors.waterSource}</span>` : ''}
        <div class="radio-card-group">
          ${Object.entries(WATER_SOURCES).map(([key, source]) => `
            <label class="radio-card">
              <input type="radio" name="waterSource" value="${key}" ${state.formData.waterSource === key ? 'checked' : ''}>
              <div class="radio-card-content">
                <div class="radio-card-icon">${source.icon}</div>
                <div class="radio-card-title">${source.label}</div>
                <div class="radio-card-subtitle">${source.description}</div>
              </div>
            </label>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderStep4() {
  return `
    <div>
      <h3 style="margin-bottom: 0.5rem;">Your Experience</h3>
      <p class="text-muted" style="margin-bottom: 2rem;">Help us tailor our recommendations to your skill level</p>
      
      <div class="form-group">
        <label class="form-label">Farming Experience</label>
        ${state.errors.experience ? `<span class="form-error">${state.errors.experience}</span>` : ''}
        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          ${Object.entries(EXPERIENCE_LEVELS).map(([key, level]) => `
            <label class="radio-card">
              <input type="radio" name="experience" value="${level.value}" ${state.formData.experience === level.value ? 'checked' : ''}>
              <div class="radio-card-content" style="text-align: left; display: flex; align-items: center; gap: 1rem;">
                <div style="font-size: 1.5rem;">${level.icon}</div>
                <div style="flex: 1;">
                  <div class="radio-card-title" style="text-align: left;">${level.label}</div>
                  <div class="radio-card-subtitle" style="text-align: left;">${level.description}</div>
                </div>
              </div>
            </label>
          `).join('')}
        </div>
      </div>
      
      <div class="form-group">
        <label class="form-label">Current Situation (Optional)</label>
        <textarea name="currentSituation" class="form-textarea" rows="3" 
                  placeholder="Anything else we should know? e.g. 'I work full-time and can only farm on weekends' or 'I have a family member who can manage daily tasks'"
                  maxlength="300">${state.formData.currentSituation}</textarea>
        <span class="form-helper">${state.formData.currentSituation.length}/300 characters</span>
      </div>
    </div>
  `;
}

function renderStep5() {
  return `
    <div>
      <h3 style="margin-bottom: 0.5rem;">Your Goals</h3>
      <p class="text-muted" style="margin-bottom: 1rem; font-style: italic;">This is the most important step. Our AI adjusts its entire recommendation based on what you're trying to achieve.</p>
      
      <div class="form-group">
        <label class="form-label">Primary Goal</label>
        ${state.errors.goal ? `<span class="form-error">${state.errors.goal}</span>` : ''}
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          ${Object.entries(GOALS).map(([key, goal]) => `
            <label class="radio-card">
              <input type="radio" name="goal" value="${goal.value}" ${state.formData.goal === goal.value ? 'checked' : ''}>
              <div class="radio-card-content" style="text-align: left; padding: 1.5rem;">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem;">
                  <div style="font-size: 2rem;">${goal.icon}</div>
                  <div class="radio-card-title" style="text-align: left; font-size: 1.25rem;">${goal.label}</div>
                </div>
                <div class="radio-card-subtitle" style="text-align: left; line-height: 1.6;">${goal.description}</div>
              </div>
            </label>
          `).join('')}
        </div>
      </div>
      
      <div class="form-group">
        <label class="form-label">Anything else you want to tell the agronomist? (Optional)</label>
        <textarea name="notes" class="form-textarea" rows="3" 
                  placeholder="e.g. 'I have existing infrastructure', 'My neighbor grows tomatoes successfully', 'I want to sell at Marikiti market'"
                  maxlength="300">${state.formData.notes}</textarea>
        <span class="form-helper">${state.formData.notes.length}/300 characters</span>
      </div>
    </div>
  `;
}

function attachStepEventListeners() {
  const form = document.getElementById('assessment-form');

  // Update form data on input change
  form.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('input', (e) => {
      const { name, value } = e.target;
      state.formData[name] = value;

      // Update budget display in real-time
      if (name === 'budget') {
        const display = document.getElementById('budget-display');
        if (display) {
          display.textContent = formatCurrency(value);
          // Update range background
          e.target.style.background = `linear-gradient(to right, var(--harvest) 0%, var(--harvest) ${((value - 5000) / (500000 - 5000)) * 100}%, var(--earth) ${((value - 5000) / (500000 - 5000)) * 100}%, var(--earth) 100%)`;
        }
      }
    });

    input.addEventListener('change', (e) => {
      const { name, value } = e.target;
      state.formData[name] = value;
    });
  });
}

function updateNavigationButtons() {
  // Back button visibility
  backBtn.style.visibility = state.currentStep > 1 ? 'visible' : 'hidden';

  // Next button text
  nextBtn.textContent = state.currentStep === 5 ? 'Submit My Report →' : 'Next →';
}

async function submitForm() {
  // Final validation
  const allErrors = validateAllSteps(state.formData);
  if (Object.keys(allErrors).length > 0) {
    state.errors = allErrors;
    state.currentStep = 1; // Go back to first step with errors
    renderForm();
    return;
  }

  // Show submission screen
  showScreen('submission');
  showLoadingState();

  // 🔧 n8n webhook URL
  const webhookUrl = 'https://nairobiaicommunity.app.n8n.cloud/webhook/submit-assessment';

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.formData)
    });

    if (!response.ok) throw new Error('Submission failed');

    showSuccessState();
  } catch (error) {
    console.error('Submission error:', error);
    showErrorState();
  }
}

function simulateSubmission() {
  return new Promise((resolve) => {
    const steps = [
      'Saving your profile securely',
      `Fetching weather data for ${state.formData.county}`,
      'AI agronomist is building your report...'
    ];

    const container = document.getElementById('loading-steps');
    container.innerHTML = '';

    steps.forEach((step, index) => {
      setTimeout(() => {
        const stepEl = document.createElement('div');
        stepEl.style.cssText = 'display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; opacity: 0; animation: fadeInUp 0.4s ease forwards;';
        stepEl.innerHTML = `
          <div style="color: var(--leaf); font-size: 1.25rem;">${index === steps.length - 1 ? '⟳' : '✓'}</div>
          <div style="color: var(--text-muted);">${step}</div>
        `;
        container.appendChild(stepEl);

        if (index === steps.length - 1) {
          setTimeout(resolve, 1500);
        }
      }, index * 1500);
    });
  });
}

function showLoadingState() {
  document.getElementById('loading-state').style.display = 'block';
  document.getElementById('success-state').style.display = 'none';
  document.getElementById('error-state').style.display = 'none';
}

function showSuccessState() {
  document.getElementById('loading-state').style.display = 'none';
  document.getElementById('success-state').style.display = 'block';
  document.getElementById('error-state').style.display = 'none';
  document.getElementById('user-email').textContent = state.formData.email;
}

function showErrorState() {
  document.getElementById('loading-state').style.display = 'none';
  document.getElementById('success-state').style.display = 'none';
  document.getElementById('error-state').style.display = 'block';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
