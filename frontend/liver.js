document.getElementById('liver-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get all form values
  const formData = {
    age: document.getElementById('liver-age').value,
    gender: document.getElementById('liver-gender').value,
    totalBilirubin: document.getElementById('liver-total-bilirubin').value,
    directBilirubin: document.getElementById('liver-direct-bilirubin').value,
    alkalinePhosphotase: document.getElementById('liver-alkaline-phosphotase').value,
    alamineAminotransferase: document.getElementById('liver-alamine-aminotransferase').value,
    aspartateAminotransferase: document.getElementById('liver-aspartate-aminotransferase').value,
    totalProtiens: document.getElementById('liver-total-protiens').value,
    albumin: document.getElementById('liver-albumin').value,
    albuminGlobulinRatio: document.getElementById('liver-albumin-globulin-ratio').value
  };
  
  console.log('Liver Form Data:', formData); // For debugging
  
  // For demo - random results (replace with actual backend API)
  const hasDisease = Math.random() > 0.5;
  const diseaseProbability = (Math.random() * 100).toFixed(1);
  
  if (hasDisease) {
    document.getElementById('liver-result-text').textContent = 'Result: Liver Disease Detected';
    document.getElementById('liver-result-text').style.color = '#c62828';
    document.getElementById('liver-recommendation').textContent = `Probability: ${diseaseProbability}% - Liver disease detected. Immediate consultation with a hepatologist is recommended.`;
    
    // Analysis based on input values
    const analysis = generateLiverAnalysis(formData);
    document.getElementById('liver-analysis').innerHTML = analysis;
  } else {
    document.getElementById('liver-result-text').textContent = 'Result: No Liver Disease Detected';
    document.getElementById('liver-result-text').style.color = '#2e7d32';
    document.getElementById('liver-recommendation').textContent = `Probability: ${diseaseProbability}% - No significant liver disease detected. Maintain healthy lifestyle and regular checkups.`;
    document.getElementById('liver-analysis').innerHTML = '<li>All liver function parameters within normal ranges</li>';
  }
  
  document.getElementById('liver-results').style.display = 'block';
  document.getElementById('liver-results').scrollIntoView({ behavior: 'smooth' });
});

function generateLiverAnalysis(formData) {
  const analysis = [];
  
  // Analyze each parameter
  if (formData.totalBilirubin > 1.2) {
    analysis.push('<li>Elevated Total Bilirubin: Possible liver inflammation or bile duct obstruction</li>');
  }
  
  if (formData.directBilirubin > 0.3) {
    analysis.push('<li>Elevated Direct Bilirubin: Suggests liver cell damage</li>');
  }
  
  if (formData.alkalinePhosphotase > 120) {
    analysis.push('<li>High Alkaline Phosphatase: Possible bile duct issues or bone disease</li>');
  }
  
  if (formData.alamineAminotransferase > 40) {
    analysis.push('<li>Elevated ALT: Indicates liver cell injury</li>');
  }
  
  if (formData.aspartateAminotransferase > 40) {
    analysis.push('<li>Elevated AST: Suggests liver damage</li>');
  }
  
  if (formData.albumin < 3.4) {
    analysis.push('<li>Low Albumin: Possible chronic liver disease or malnutrition</li>');
  }
  
  if (formData.albuminGlobulinRatio < 1.0) {
    analysis.push('<li>Low A/G Ratio: May indicate chronic inflammatory conditions</li>');
  }
  
  if (analysis.length === 0) {
    analysis.push('<li>All liver function parameters appear to be within normal ranges</li>');
  }
  
  return analysis.join('');
}

// Clear form results when form is reset
document.getElementById('liver-form').addEventListener('reset', function() {
  document.getElementById('liver-results').style.display = 'none';
});

// Add normal range information dynamically
document.addEventListener('DOMContentLoaded', function() {
  const normalRanges = {
    'liver-total-bilirubin': 'Normal: 0.1-1.2 mg/dL',
    'liver-direct-bilirubin': 'Normal: 0.0-0.3 mg/dL',
    'liver-alkaline-phosphotase': 'Normal: 44-147 IU/L',
    'liver-alamine-aminotransferase': 'Normal: 7-56 IU/L',
    'liver-aspartate-aminotransferase': 'Normal: 10-40 IU/L',
    'liver-total-protiens': 'Normal: 6.0-8.3 g/dL',
    'liver-albumin': 'Normal: 3.4-5.4 g/dL',
    'liver-albumin-globulin-ratio': 'Normal: 1.0-2.0'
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