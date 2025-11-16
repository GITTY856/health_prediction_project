document.getElementById('diabetes-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get all form values
  const formData = {
    glucose: document.getElementById('diabetes-glucose').value,
    bloodPressure: document.getElementById('diabetes-bp').value,
    skinThickness: document.getElementById('diabetes-skin-thickness').value,
    insulin: document.getElementById('diabetes-insulin').value,
    bmi: document.getElementById('diabetes-bmi').value,
    diabetesPedigreeFunction: document.getElementById('diabetes-dpf').value,
    age: document.getElementById('diabetes-age').value
  };
  
  console.log('Diabetes Form Data:', formData); // For debugging
  
  // For demo - random results (replace with actual backend API)
  const probability = (Math.random() * 100).toFixed(1);
  const hasDiabetes = probability > 50;
  
  // Update probability bar
  const probabilityFill = document.createElement('div');
  probabilityFill.className = 'probability-fill';
  probabilityFill.style.width = `${probability}%`;
  
  const probabilityBar = document.createElement('div');
  probabilityBar.className = 'probability-bar';
  probabilityBar.appendChild(probabilityFill);
  
  const probabilityText = document.createElement('div');
  probabilityText.className = 'probability-text';
  probabilityText.textContent = `Diabetes Probability: ${probability}%`;
  
  if (hasDiabetes) {
    document.getElementById('diabetes-result-text').textContent = 'Result: Diabetes Risk Detected';
    document.getElementById('diabetes-result-text').style.color = '#c62828';
    document.getElementById('diabetes-recommendation').textContent = 'You are likely to have Diabetes. Visit an Endocrinologist or Diabetologist. Maintain low sugar diet, regular exercise, and sleep well.';
  } else {
    document.getElementById('diabetes-result-text').textContent = 'Result: No Diabetes Risk Detected';
    document.getElementById('diabetes-result-text').style.color = '#2e7d32';
    document.getElementById('diabetes-recommendation').textContent = 'You are not diabetic. Stay active, eat balanced meals, and get checkups regularly.';
  }
  
  // Clear previous probability display
  const existingProbability = document.getElementById('diabetes-probability');
  existingProbability.innerHTML = '';
  existingProbability.appendChild(probabilityBar);
  existingProbability.appendChild(probabilityText);
  
  // Analysis based on input values
  const analysis = generateDiabetesAnalysis(formData);
  document.getElementById('diabetes-analysis').innerHTML = analysis;
  
  document.getElementById('diabetes-results').style.display = 'block';
  document.getElementById('diabetes-results').scrollIntoView({ behavior: 'smooth' });
});

function generateDiabetesAnalysis(formData) {
  const analysis = [];
  
  // Analyze each parameter based on medical standards
  if (formData.glucose > 125) {
    analysis.push('<li>High Glucose Level: Fasting glucose above 125 mg/dL indicates diabetes risk</li>');
  } else if (formData.glucose > 100) {
    analysis.push('<li>Elevated Glucose Level: Pre-diabetes range (100-125 mg/dL)</li>');
  }
  
  if (formData.bloodPressure > 130) {
    analysis.push('<li>High Blood Pressure: Hypertension increases diabetes complications risk</li>');
  }
  
  if (formData.skinThickness > 35) {
    analysis.push('<li>Increased Skin Thickness: May indicate insulin resistance</li>');
  }
  
  if (formData.insulin > 200) {
    analysis.push('<li>High Insulin Level: Suggests insulin resistance</li>');
  }
  
  if (formData.bmi >= 25) {
    if (formData.bmi >= 30) {
      analysis.push('<li>Obesity (BMI ≥ 30): Major risk factor for Type 2 diabetes</li>');
    } else {
      analysis.push('<li>Overweight (BMI 25-29.9): Increased diabetes risk</li>');
    }
  }
  
  if (formData.diabetesPedigreeFunction > 0.8) {
    analysis.push('<li>High Genetic Predisposition: Strong family history of diabetes</li>');
  }
  
  if (formData.age > 45) {
    analysis.push('<li>Age Factor: Diabetes risk increases with age, especially after 45</li>');
  }
  
  if (analysis.length === 0) {
    analysis.push('<li>All parameters appear to be within low-risk ranges</li>');
    analysis.push('<li>Maintain healthy lifestyle with balanced diet and regular exercise</li>');
  }
  
  return analysis.join('');
}

// Clear form results when form is reset
document.getElementById('diabetes-form').addEventListener('reset', function() {
  document.getElementById('diabetes-results').style.display = 'none';
});

// Add normal range information dynamically
document.addEventListener('DOMContentLoaded', function() {
  const normalRanges = {
    'diabetes-glucose': 'Normal: 70-100 mg/dL (fasting)',
    'diabetes-bp': 'Normal: < 120/80 mm/Hg',
    'diabetes-skin-thickness': 'Normal: < 25 mm (triceps)',
    'diabetes-insulin': 'Normal: 2-25 μU/mL (fasting)',
    'diabetes-bmi': 'Normal: 18.5-24.9 kg/m²',
    'diabetes-dpf': 'Normal: < 0.42 (low genetic risk)',
    'diabetes-age': 'Risk increases significantly after age 45'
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