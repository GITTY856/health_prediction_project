document.getElementById('kidney-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get all form values
  const formData = {
    age: document.getElementById('kidney-age').value,
    bp: document.getElementById('kidney-bp').value,
    sg: document.getElementById('kidney-sg').value,
    al: document.getElementById('kidney-al').value,
    su: document.getElementById('kidney-su').value,
    rbc: document.getElementById('kidney-rbc').value,
    pc: document.getElementById('kidney-pc').value,
    pcc: document.getElementById('kidney-pcc').value,
    ba: document.getElementById('kidney-ba').value,
    bgr: document.getElementById('kidney-bgr').value,
    bu: document.getElementById('kidney-bu').value,
    sc: document.getElementById('kidney-sc').value,
    sod: document.getElementById('kidney-sod').value,
    pot: document.getElementById('kidney-pot').value,
    hemo: document.getElementById('kidney-hemo').value,
    pcv: document.getElementById('kidney-pcv').value,
    wc: document.getElementById('kidney-wc').value,
    rc: document.getElementById('kidney-rc').value,
    htn: document.getElementById('kidney-htn').checked,
    dm: document.getElementById('kidney-dm').checked,
    cad: document.getElementById('kidney-cad').checked,
    appet: document.getElementById('kidney-appet').value,
    pe: document.getElementById('kidney-pe').value,
    ane: document.getElementById('kidney-ane').value
  };
  
  console.log('Kidney Form Data:', formData); // For debugging
  
  // For demo - random results (replace with actual backend API)
  const hasDisease = Math.random() > 0.5;
  const diseaseProbability = (Math.random() * 100).toFixed(1);
  
  if (hasDisease) {
    document.getElementById('kidney-result-text').textContent = 'Result: CKD Risk Detected';
    document.getElementById('kidney-result-text').style.color = '#c62828';
    document.getElementById('kidney-recommendation').textContent = `Probability: ${diseaseProbability}% - Chronic Kidney Disease risk detected. Immediate consultation with a nephrologist is recommended.`;
    
    // Analysis based on input values
    const analysis = generateKidneyAnalysis(formData);
    document.getElementById('kidney-analysis').innerHTML = analysis;
  } else {
    document.getElementById('kidney-result-text').textContent = 'Result: No CKD Risk Detected';
    document.getElementById('kidney-result-text').style.color = '#2e7d32';
    document.getElementById('kidney-recommendation').textContent = `Probability: ${diseaseProbability}% - No significant kidney disease risk detected. Maintain healthy lifestyle and regular checkups.`;
    document.getElementById('kidney-analysis').innerHTML = '<li>All kidney function parameters within normal ranges</li>';
  }
  
  document.getElementById('kidney-results').style.display = 'block';
  document.getElementById('kidney-results').scrollIntoView({ behavior: 'smooth' });
});

function generateKidneyAnalysis(formData) {
  const analysis = [];
  
  // Analyze each parameter
  if (formData.bp > 140) {
    analysis.push('<li>High Blood Pressure: Risk of kidney vessel damage</li>');
  }
  
  if (formData.sg < 1.010 || formData.sg > 1.025) {
    analysis.push('<li>Abnormal Specific Gravity: Possible kidney concentration issues</li>');
  }
  
  if (formData.al > 1) {
    analysis.push('<li>Albumin in Urine: Possible kidney damage</li>');
  }
  
  if (formData.su > 0) {
    analysis.push('<li>Sugar in Urine: Possible diabetes-related kidney issues</li>');
  }
  
  if (formData.rbc === 'abnormal') {
    analysis.push('<li>Abnormal RBC in Urine: Possible kidney inflammation</li>');
  }
  
  if (formData.pc === 'abnormal') {
    analysis.push('<li>Abnormal Pus Cells: Possible infection</li>');
  }
  
  if (formData.pcc === 'present') {
    analysis.push('<li>Pus Cell Clumps: Indicates infection</li>');
  }
  
  if (formData.ba === 'present') {
    analysis.push('<li>Bacteria Present: Urinary tract infection</li>');
  }
  
  if (formData.bgr > 140) {
    analysis.push('<li>High Blood Glucose: Diabetes risk affecting kidneys</li>');
  }
  
  if (formData.bu > 40) {
    analysis.push('<li>High Blood Urea: Waste buildup in blood</li>');
  }
  
  if (formData.sc > 1.4) {
    analysis.push('<li>High Serum Creatinine: Reduced kidney filtration</li>');
  }
  
  if (formData.sod < 135 || formData.sod > 145) {
    analysis.push('<li>Abnormal Sodium Levels: Electrolyte imbalance</li>');
  }
  
  if (formData.pot < 3.5 || formData.pot > 5.0) {
    analysis.push('<li>Abnormal Potassium Levels: Kidney regulation issues</li>');
  }
  
  if (formData.hemo < 12) {
    analysis.push('<li>Low Hemoglobin: Possible anemia due to CKD</li>');
  }
  
  if (formData.htn) {
    analysis.push('<li>Hypertension: Major risk factor for kidney disease</li>');
  }
  
  if (formData.dm) {
    analysis.push('<li>Diabetes Mellitus: Leading cause of kidney disease</li>');
  }
  
  if (formData.appet === 'poor') {
    analysis.push('<li>Poor Appetite: Common in kidney disease</li>');
  }
  
  if (formData.pe === 'yes') {
    analysis.push('<li>Pedal Edema: Fluid retention indicating kidney issues</li>');
  }
  
  if (formData.ane === 'yes') {
    analysis.push('<li>Anemia: Often associated with chronic kidney disease</li>');
  }
  
  if (analysis.length === 0) {
    analysis.push('<li>All kidney function parameters appear to be within normal ranges</li>');
  }
  
  return analysis.join('');
}

// Clear form results when form is reset
document.getElementById('kidney-form').addEventListener('reset', function() {
  document.getElementById('kidney-results').style.display = 'none';
});

// Add normal range information dynamically
document.addEventListener('DOMContentLoaded', function() {
  const normalRanges = {
    'kidney-age': 'Normal: N/A (Risk increases with age)',
    'kidney-bp': 'Normal: 90-120/60-80 mm/Hg',
    'kidney-sg': 'Normal: 1.005-1.030',
    'kidney-al': 'Normal: 0 (Trace amounts acceptable)',
    'kidney-su': 'Normal: 0',
    'kidney-bgr': 'Normal: 70-140 mg/dL',
    'kidney-bu': 'Normal: 7-20 mg/dL',
    'kidney-sc': 'Normal: 0.6-1.4 mg/dL',
    'kidney-sod': 'Normal: 135-145 mEq/L',
    'kidney-pot': 'Normal: 3.5-5.0 mEq/L',
    'kidney-hemo': 'Normal: 12-16 g/dL (F), 13.5-17.5 g/dL (M)',
    'kidney-pcv': 'Normal: 36-48% (F), 40-52% (M)',
    'kidney-wc': 'Normal: 4,000-11,000 cells/cumm',
    'kidney-rc': 'Normal: 4.2-5.4 million/cmm (F), 4.7-6.1 million/cmm (M)'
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