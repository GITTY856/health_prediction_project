const gridItems = document.querySelectorAll('.grid-item');
const symptomSection = document.getElementById('symptom-section');
const symptomTitle = document.getElementById('symptom-title');
const symptomInput = document.getElementById('symptoms');
const submitBtn = document.getElementById('submit-btn');
const clearBtn = document.getElementById('clear-btn');

// Modal elements
const copdModal = document.getElementById('copd-modal');
const closeBtn = document.querySelector('.close-btn');
const copdSubmit = document.getElementById('copd-submit');
const copdClear = document.getElementById('copd-clear');
const copdResults = document.getElementById('copd-results');

// When any disease/organ is clicked
gridItems.forEach(item => {
  item.addEventListener('click', () => {
    const organ = item.dataset.organ;
    const disease = item.dataset.disease;
    
    if (disease === 'copd') {
      // Show COPD modal
      copdModal.style.display = 'block';
      console.log('COPD modal opened'); // Debug
    } else {
      // Show generic symptoms section
      const title = organ
        ? `Enter Symptoms for ${organ.toUpperCase()}`
        : `Enter Symptoms for ${disease.toUpperCase()}`;

      symptomTitle.textContent = title;
      symptomSection.style.display = "block";
    }
  });
});

// Close modal when X is clicked
closeBtn.addEventListener('click', () => {
  copdModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
  if (event.target === copdModal) {
    copdModal.style.display = 'none';
  }
});

// COPD Submit button
copdSubmit.addEventListener('click', () => {
  // For now, just show sample results (backend integration would go here)
  const severityLevels = ['Mild', 'Moderate', 'Severe', 'Very Severe'];
  const randomSeverity = severityLevels[Math.floor(Math.random() * severityLevels.length)];
  
  document.getElementById('copd-severity-result').textContent = `Severity: ${randomSeverity}`;
  
  // Set recommendations based on severity
  let recommendation = '';
  switch(randomSeverity) {
    case 'Mild':
      recommendation = 'Mild COPD — early stage, avoid smoking, maintain clean air, and do breathing exercises.';
      break;
    case 'Moderate':
      recommendation = 'Moderate COPD — maintain medications and pulmonary exercises regularly.';
      break;
    case 'Severe':
      recommendation = 'Severe COPD — inhaler therapy and regular pulmonologist visits required.';
      break;
    case 'Very Severe':
      recommendation = 'Very Severe COPD — may require oxygen therapy and constant monitoring.';
      break;
  }
  
  document.getElementById('copd-recommendation').textContent = recommendation;
  copdResults.style.display = 'block';
  
  // Scroll to results
  copdResults.scrollIntoView({ behavior: 'smooth' });
});

// COPD Clear button
copdClear.addEventListener('click', () => {
  // Clear all COPD form fields
  const copdInputs = copdModal.querySelectorAll('input, select');
  copdInputs.forEach(input => {
    if (input.type === 'checkbox') {
      input.checked = false;
    } else if (input.type === 'number' || input.tagName === 'SELECT') {
      input.value = '';
    }
  });
  
  // Hide results
  copdResults.style.display = 'none';
});

// Original submit button (for generic symptoms)
submitBtn.addEventListener('click', () => {
  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;
  const weight = document.getElementById('weight').value;
  const gender = document.getElementById('gender').value;
  const symptoms = symptomInput.value;

  if (!name || !age || !weight || !gender || !symptoms) {
    alert("Please fill all fields before submitting!");
    return;
  }

  alert(`✅ Data Submitted Successfully!\n\nName: ${name}\nAge: ${age}\nGender: ${gender}\nSymptoms: ${symptoms}`);
});

// Original clear button
clearBtn.addEventListener('click', () => {
  symptomInput.value = "";
  document.getElementById('name').value = "";
  document.getElementById('age').value = "";
  document.getElementById('weight').value = "";
  document.getElementById('gender').value = "";
  symptomSection.style.display = "none";
});