document.getElementById('heart-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get all form values
  const formData = {
    age: document.getElementById('heart-age').value,
    sex: document.getElementById('heart-sex').value,
    chestPainType: document.getElementById('heart-chest-pain').value,
    restingBP: document.getElementById('heart-resting-bp').value,
    cholesterol: document.getElementById('heart-cholesterol').value,
    fastingBS: document.getElementById('heart-fasting-bs').value,
    restingECG: document.getElementById('heart-resting-ecg').value,
    maxHR: document.getElementById('heart-max-hr').value,
    exerciseAngina: document.getElementById('heart-exercise-angina').value,
    oldpeak: document.getElementById('heart-oldpeak').value,
    stSlope: document.getElementById('heart-st-slope').value
  };
  
  console.log('Heart Form Data:', formData); // For debugging
  
  // For demo - random results (replace with actual backend API)
  const hasDisease = Math.random() > 0.5;
  const diseaseProbability = (Math.random() * 100).toFixed(1);
  
  if (hasDisease) {
    document.getElementById('heart-result-text').textContent = 'Result: Heart Disease Risk Detected';
    document.getElementById('heart-result-text').style.color = '#c62828';
    document.getElementById('heart-recommendation').textContent = `Probability: ${diseaseProbability}% - High risk of Heart Disease detected. Consult a Cardiologist immediately.`;
    
    // Analysis based on input values
    const analysis = generateHeartAnalysis(formData);
    document.getElementById('heart-analysis').innerHTML = analysis;
  } else {
    document.getElementById('heart-result-text').textContent = 'Result: No Heart Disease Risk Detected';
    document.getElementById('heart-result-text').style.color = '#2e7d32';
    document.getElementById('heart-recommendation').textContent = `Probability: ${diseaseProbability}% - Low risk of Heart Disease detected. Continue preventive care.`;
    document.getElementById('heart-analysis').innerHTML = '<li>All cardiac parameters appear to be within normal ranges</li>';
  }
  
  document.getElementById('heart-results').style.display = 'block';
  document.getElementById('heart-results').scrollIntoView({ behavior: 'smooth' });
});

function generateHeartAnalysis(formData) {
  const analysis = [];
  
  // Analyze each parameter based on medical standards
  if (formData.age > 45) {
    analysis.push('<li>Age Factor: Cardiovascular risk increases with age (especially after 45)</li>');
  }
  
  if (formData.sex === 'M') {
    analysis.push('<li>Gender: Males have higher heart disease risk</li>');
  }
  
  if (formData.chestPainType === 'ASY' || formData.chestPainType === 'NAP') {
    analysis.push('<li>Chest Pain Type: Atypical or non-anginal pain patterns increase risk</li>');
  }
  
  if (formData.restingBP > 140) {
    analysis.push('<li>High Resting BP: Hypertension is a major cardiovascular risk factor</li>');
  }
  
  if (formData.cholesterol > 240) {
    analysis.push('<li>High Cholesterol: Elevated levels increase plaque buildup risk</li>');
  }
  
  if (formData.fastingBS > 126) {
    analysis.push('<li>High Fasting Blood Sugar: Diabetes or pre-diabetes increases heart disease risk</li>');
  }
  
  if (formData.restingECG === 'ST' || formData.restingECG === 'LVH') {
    analysis.push('<li>Abnormal Resting ECG: ST-T wave changes or LVH indicate cardiac stress</li>');
  }
  
  if (formData.maxHR < (220 - formData.age) * 0.85) {
    analysis.push('<li>Low Max Heart Rate: May indicate poor cardiovascular fitness</li>');
  }
  
  if (formData.exerciseAngina === 'Y') {
    analysis.push('<li>Exercise Angina: Chest pain during exertion suggests coronary artery disease</li>');
  }
  
  if (formData.oldpeak > 2.0) {
    analysis.push('<li>High ST Depression: Significant ST depression indicates myocardial ischemia</li>');
  }
  
  if (formData.stSlope === 'Flat' || formData.stSlope === 'Down') {
    analysis.push('<li>Abnormal ST Slope: Flat or downward sloping suggests coronary artery disease</li>');
  }
  
  if (analysis.length === 0) {
    analysis.push('<li>All cardiac parameters appear to be within normal ranges</li>');
    analysis.push('<li>Maintain healthy lifestyle with regular exercise and balanced diet</li>');
  }
  
  return analysis.join('');
}

// Clear form results when form is reset
document.getElementById('heart-form').addEventListener('reset', function() {
  document.getElementById('heart-results').style.display = 'none';
});

// Add normal range information dynamically
document.addEventListener('DOMContentLoaded', function() {
  const normalRanges = {
    'heart-age': 'Risk increases significantly after age 45',
    'heart-resting-bp': 'Normal: < 120/80 mm/Hg',
    'heart-cholesterol': 'Normal: < 200 mg/dL',
    'heart-fasting-bs': 'Normal: 70-100 mg/dL (fasting)',
    'heart-max-hr': 'Normal: ~(220 - age) bpm',
    'heart-oldpeak': 'Normal: 0-1.0 mm ST depression'
  };
  
  // Chest pain type explanations
  const chestPainInfo = {
    'TA': 'Typical Angina',
    'ATA': 'Atypical Angina', 
    'NAP': 'Non-Anginal Pain',
    'ASY': 'Asymptomatic'
  };
  
  for (const [id, range] of Object.entries(normalRanges)) {
    const input = document.getElementById(id);
    if (input) {
      const rangeSpan = document.createElement('span');
      rangeSpan.className = 'normal-range';
      rangeSpan.textContent = range;
      input.parentNode.appendChild(rangeSpan);
    }
  }
  
  // Add chest pain type information
  const chestPainSelect = document.getElementById('heart-chest-pain');
  if (chestPainSelect) {
    chestPainSelect.addEventListener('change', function() {
      const selectedOption = this.options[this.selectedIndex];
      if (selectedOption.value && chestPainInfo[selectedOption.value]) {
        // Remove existing info
        const existingInfo = this.parentNode.querySelector('.chest-pain-info');
        if (existingInfo) existingInfo.remove();
        
        const infoSpan = document.createElement('span');
        infoSpan.className = 'normal-range chest-pain-info';
        infoSpan.textContent = chestPainInfo[selectedOption.value];
        this.parentNode.appendChild(infoSpan);
      }
    });
  }
});