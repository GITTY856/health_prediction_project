document.getElementById('pancreas-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get all form values
  const formData = {
    age: document.getElementById('pancreas-age').value,
    sex: document.getElementById('pancreas-sex').value,
    cig_stat: document.getElementById('pancreas-cig-stat').value,
    pack_years: document.getElementById('pancreas-pack-years').value,
    asp: document.getElementById('pancreas-asp').value,
    ibup: document.getElementById('pancreas-ibup').value,
    diabetes_f: document.getElementById('pancreas-diabetes-f').value,
    gallblad_f: document.getElementById('pancreas-gallblad-f').value,
    liver_comorbidity: document.getElementById('pancreas-liver-comorbidity').value,
    bmi_curr: document.getElementById('pancreas-bmi-curr').value,
    bmi_20: document.getElementById('pancreas-bmi-20').value,
    bmi_50: document.getElementById('pancreas-bmi-50').value,
    panc_fh: document.getElementById('pancreas-panc-fh').value,
    fh_cancer: document.getElementById('pancreas-fh-cancer').value
  };
  
  console.log('Pancreas Form Data:', formData); // For debugging
  
  // For demo - random results (replace with actual backend API)
  const probability = (Math.random() * 100).toFixed(1);
  const hasDisease = probability > 50;
  
  // Update probability bar
  const probabilityFill = document.createElement('div');
  probabilityFill.className = 'probability-fill';
  probabilityFill.style.width = `${probability}%`;
  
  const probabilityBar = document.createElement('div');
  probabilityBar.className = 'probability-bar';
  probabilityBar.appendChild(probabilityFill);
  
  const probabilityText = document.createElement('div');
  probabilityText.className = 'probability-text';
  probabilityText.textContent = `Pancreatic Disease Probability: ${probability}%`;
  
  if (hasDisease) {
    document.getElementById('pancreas-result-text').textContent = 'Result: Pancreatic Disease Risk Detected';
    document.getElementById('pancreas-result-text').style.color = '#c62828';
    document.getElementById('pancreas-recommendation').textContent = `High risk of Pancreatic Disease detected. Consult a Gastroenterologist or Hepatologist immediately.`;
  } else {
    document.getElementById('pancreas-result-text').textContent = 'Result: No Pancreatic Disease Risk Detected';
    document.getElementById('pancreas-result-text').style.color = '#2e7d32';
    document.getElementById('pancreas-recommendation').textContent = `Low risk of Pancreatic Disease. Continue preventive care and healthy lifestyle.`;
  }
  
  // Clear previous probability display
  const existingProbability = document.getElementById('pancreas-probability');
  existingProbability.innerHTML = '';
  existingProbability.appendChild(probabilityBar);
  existingProbability.appendChild(probabilityText);
  
  // Analysis based on input values
  const analysis = generatePancreasAnalysis(formData);
  document.getElementById('pancreas-analysis').innerHTML = analysis;
  
  document.getElementById('pancreas-results').style.display = 'block';
  document.getElementById('pancreas-results').scrollIntoView({ behavior: 'smooth' });
});

function generatePancreasAnalysis(formData) {
  const analysis = [];
  
  // Analyze each parameter based on medical standards
  if (formData.age > 50) {
    analysis.push('<li>Age Factor: Pancreatic disease risk increases significantly after age 50</li>');
  }
  
  if (formData.sex === '1') {
    analysis.push('<li>Gender: Males have slightly higher pancreatic disease risk</li>');
  }
  
  if (formData.cig_stat === '2') {
    analysis.push('<li>Current Smoker: Smoking is a major risk factor for pancreatic diseases</li>');
  } else if (formData.cig_stat === '1') {
    analysis.push('<li>Former Smoker: Previous smoking history still contributes to risk</li>');
  }
  
  if (formData.pack_years > 10) {
    analysis.push('<li>High Pack Years: Significant smoking history increases pancreatic risk</li>');
  }
  
  if (formData.diabetes_f === '1') {
    analysis.push('<li>Diabetes History: Diabetes is strongly associated with pancreatic issues</li>');
  }
  
  if (formData.gallblad_f === '1') {
    analysis.push('<li>Gallbladder Disease: Gallbladder issues can affect pancreatic health</li>');
  }
  
  if (formData.liver_comorbidity === '1') {
    analysis.push('<li>Liver Comorbidity: Liver conditions can impact pancreatic function</li>');
  }
  
  if (formData.bmi_curr >= 30) {
    analysis.push('<li>Current Obesity: High BMI increases pancreatic disease risk</li>');
  } else if (formData.bmi_curr >= 25) {
    analysis.push('<li>Current Overweight: Elevated BMI contributes to pancreatic risk</li>');
  }
  
  if (formData.bmi_50 >= 30) {
    analysis.push('<li>Obesity at Age 50: Historical obesity is a significant risk factor</li>');
  }
  
  if (formData.panc_fh === '1') {
    analysis.push('<li>Family History: Genetic predisposition to pancreatic diseases</li>');
  }
  
  if (formData.fh_cancer === '1') {
    analysis.push('<li>Family Cancer History: Increases overall cancer risk including pancreatic</li>');
  }
  
  if (analysis.length === 0) {
    analysis.push('<li>All parameters appear to be within low-risk ranges</li>');
    analysis.push('<li>Maintain healthy lifestyle with balanced diet and regular exercise</li>');
  }
  
  return analysis.join('');
}

// Clear form results when form is reset
document.getElementById('pancreas-form').addEventListener('reset', function() {
  document.getElementById('pancreas-results').style.display = 'none';
});

// Add information tooltips dynamically
document.addEventListener('DOMContentLoaded', function() {
  const fieldInfo = {
    'pancreas-pack-years': 'Pack Years = (Cigarettes per day ÷ 20) × Years smoked',
    'pancreas-bmi-curr': 'BMI Categories: Underweight (<18.5), Normal (18.5-24.9), Overweight (25-29.9), Obese (≥30)',
    'pancreas-bmi-20': 'BMI at young adulthood can indicate long-term health patterns',
    'pancreas-bmi-50': 'BMI at middle age is significant for pancreatic health assessment'
  };
  
  for (const [id, info] of Object.entries(fieldInfo)) {
    const input = document.getElementById(id);
    if (input) {
      const infoSpan = document.createElement('span');
      infoSpan.className = 'info-tooltip';
      infoSpan.textContent = info;
      input.parentNode.appendChild(infoSpan);
    }
  }
});