document.getElementById('stroke-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get all form values
  const formData = {
    gender: document.getElementById('stroke-gender').value,
    age: document.getElementById('stroke-age').value,
    hypertension: document.getElementById('stroke-hypertension').checked,
    heart_disease: document.getElementById('stroke-heart-disease').checked,
    ever_married: document.getElementById('stroke-ever-married').value,
    work_type: document.getElementById('stroke-work-type').value,
    residence_type: document.getElementById('stroke-residence-type').value,
    avg_glucose_level: document.getElementById('stroke-avg-glucose').value,
    bmi: document.getElementById('stroke-bmi').value,
    smoking_status: document.getElementById('stroke-smoking-status').value
  };
  
  console.log('Stroke Form Data:', formData); // For debugging
  
  // For demo - random results (replace with actual backend API call to your Python model)
  const probability = (Math.random() * 100).toFixed(1);
  const hasStrokeRisk = probability > 30; // Lower threshold for stroke risk
  
  // Update probability bar
  const probabilityFill = document.createElement('div');
  probabilityFill.className = 'probability-fill';
  probabilityFill.style.width = `${probability}%`;
  
  const probabilityBar = document.createElement('div');
  probabilityBar.className = 'probability-bar';
  probabilityBar.appendChild(probabilityFill);
  
  const probabilityText = document.createElement('div');
  probabilityText.className = 'probability-text';
  probabilityText.textContent = `Stroke Risk Probability: ${probability}%`;
  
  if (hasStrokeRisk) {
    document.getElementById('stroke-result-text').textContent = 'Result: High Stroke Risk Detected';
    document.getElementById('stroke-result-text').style.color = '#c62828';
    document.getElementById('stroke-recommendation').textContent = 'You have significant risk factors for stroke. Consult a Neurologist immediately. Control blood pressure, maintain healthy lifestyle, and monitor regularly.';
  } else {
    document.getElementById('stroke-result-text').textContent = 'Result: Low Stroke Risk';
    document.getElementById('stroke-result-text').style.color = '#2e7d32';
    document.getElementById('stroke-recommendation').textContent = 'You have low risk of stroke. Continue maintaining healthy lifestyle with regular exercise, balanced diet, and routine checkups.';
  }
  
  // Clear previous probability display
  const existingProbability = document.getElementById('stroke-probability');
  existingProbability.innerHTML = '';
  existingProbability.appendChild(probabilityBar);
  existingProbability.appendChild(probabilityText);
  
  // Analysis based on input values
  const analysis = generateStrokeAnalysis(formData);
  document.getElementById('stroke-analysis').innerHTML = analysis;
  
  document.getElementById('stroke-results').style.display = 'block';
  document.getElementById('stroke-results').scrollIntoView({ behavior: 'smooth' });
});

function generateStrokeAnalysis(formData) {
  const analysis = [];
  
  // Analyze each parameter based on medical standards for stroke risk
  if (formData.age > 55) {
    analysis.push('<li>Age Factor: Stroke risk increases significantly after age 55</li>');
  }
  
  if (formData.hypertension) {
    analysis.push('<li>Hypertension: High blood pressure is a major stroke risk factor</li>');
  }
  
  if (formData.heart_disease) {
    analysis.push('<li>Heart Disease: Cardiovascular conditions increase stroke risk</li>');
  }
  
  if (formData.avg_glucose_level > 140) {
    analysis.push('<li>Elevated Glucose: Diabetes and high glucose levels increase stroke risk</li>');
  } else if (formData.avg_glucose_level > 100) {
    analysis.push('<li>Borderline Glucose: Monitor sugar levels regularly</li>');
  }
  
  if (formData.bmi >= 30) {
    analysis.push('<li>Obesity: BMI ≥ 30 increases stroke risk</li>');
  } else if (formData.bmi >= 25) {
    analysis.push('<li>Overweight: BMI 25-29.9 contributes to stroke risk</li>');
  }
  
  if (formData.smoking_status === 'smokes') {
    analysis.push('<li>Current Smoker: Smoking doubles stroke risk</li>');
  } else if (formData.smoking_status === 'formerly smoked') {
    analysis.push('<li>Former Smoker: Previous smoking history still carries some risk</li>');
  }
  
  if (formData.gender === 'Male') {
    analysis.push('<li>Gender: Men have higher stroke incidence rates</li>');
  }
  
  if (analysis.length === 0) {
    analysis.push('<li>All parameters appear to be within low-risk ranges</li>');
    analysis.push('<li>Maintain healthy lifestyle with regular exercise and balanced diet</li>');
  }
  
  return analysis.join('');
}

// Clear form results when form is reset
document.getElementById('stroke-form').addEventListener('reset', function() {
  document.getElementById('stroke-results').style.display = 'none';
});

// Add normal range information dynamically
document.addEventListener('DOMContentLoaded', function() {
  const normalRanges = {
    'stroke-age': 'Risk increases after 55 years',
    'stroke-avg-glucose': 'Normal: 70-140 mg/dL',
    'stroke-bmi': 'Normal: 18.5-24.9 kg/m²'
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
});