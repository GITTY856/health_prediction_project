// disease.js — sends symptom checklist to backend /predict/disease
(() => {
  const BACKEND_URL = (() => {
    const host = window.location.hostname || "localhost";
    return `http://${host}:8000/predict/disease`;
  })();

  const form = document.getElementById('disease-form');
  const resultsBox = document.getElementById('disease-results');
  const resultText = document.getElementById('disease-result-text');
  const urgencyLabel = document.getElementById('urgency-label');
  const urgencyIndicator = document.getElementById('urgency-indicator');
  const treatmentEl = document.getElementById('disease-treatment');
  const analysisEl = document.getElementById('disease-analysis');
  const doctorRec = document.getElementById('doctor-recommendation');
  const submitBtn = document.querySelector('.submit-btn');

  function readCheckbox(id) {
    const el = document.getElementById(id);
    return !!(el && el.checked) ? 1 : 0; // model expects 1/0
  }

  function readNumber(id) {
    const el = document.getElementById(id);
    if (!el) return null;
    const v = el.value;
    return v === '' ? null : Number(v);
  }

  function readSelect(id) {
    const el = document.getElementById(id);
    if (!el) return null;
    return el.value || null;
  }

  function buildPayload() {
    // Order and names reflect rural_healthcare.py: fever, cough, headache, fatigue,
    // nausea, chest_pain, shortness, confusion, swelling, vision
    return {
      fever: readCheckbox('symptom-fever'),
      cough: readCheckbox('symptom-cough'),
      headache: readCheckbox('symptom-headache'),
      fatigue: readCheckbox('symptom-fatigue'),
      nausea: readCheckbox('symptom-nausea'),
      chest_pain: readCheckbox('symptom-chest-pain'),
      shortness: readCheckbox('symptom-shortness'),
      confusion: readCheckbox('symptom-confusion'),
      swelling: readCheckbox('symptom-swelling'),
      vision: readCheckbox('symptom-vision'),

      // extras (not used by the ML model but useful for UI/context)
      age: readNumber('disease-age'),
      duration_days: readNumber('disease-duration'),
      severity: readSelect('disease-severity')
    };
  }

  function setLoading(on) {
    if (!submitBtn) return;
    submitBtn.disabled = on;
    submitBtn.textContent = on ? 'Predicting...' : 'Predict Disease';
  }

  async function callBackend(payload) {
    const resp = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: payload })
    });
    if (!resp.ok) {
      const json = await resp.json().catch(()=>({ detail: `HTTP ${resp.status}` }));
      throw new Error(json.detail || `HTTP ${resp.status}`);
    }
    return resp.json();
  }

  function showUrgencyClass(urgencyStr) {
    urgencyLabel.textContent = (urgencyStr || '').toUpperCase();
    urgencyIndicator.classList.remove('urgency-high','urgency-medium','urgency-low');
    if (!urgencyStr) return;
    const u = urgencyStr.toLowerCase();
    if (u.includes('high') || u.includes('immediate')) urgencyIndicator.classList.add('urgency-high');
    else if (u.includes('medium') || u.includes('urgent')) urgencyIndicator.classList.add('urgency-medium');
    else urgencyIndicator.classList.add('urgency-low');
  }

  function showResults(obj) {
    // expected obj: { prediction: "Flu", treatment: "Paracetamol...", urgency: "low", analysis: ["..."] }
    resultText.textContent = `Predicted Condition: ${obj.prediction || 'Unknown'}`;
    treatmentEl.textContent = obj.treatment || 'No recommendation provided.';
    analysisEl.innerHTML = '';
    if (Array.isArray(obj.analysis)) {
      obj.analysis.forEach(line => {
        const li = document.createElement('li');
        li.innerHTML = line;
        analysisEl.appendChild(li);
      });
    } else if (typeof obj.analysis === 'string' && obj.analysis.trim()) {
      const li = document.createElement('li');
      li.innerHTML = obj.analysis;
      analysisEl.appendChild(li);
    } else {
      const li = document.createElement('li');
      li.textContent = 'No detailed analysis available.';
      analysisEl.appendChild(li);
    }
    showUrgencyClass(obj.urgency || '');
    doctorRec.textContent = obj.doctor_advice || '';
    resultsBox.style.display = 'block';
    resultsBox.scrollIntoView({ behavior: 'smooth' });
  }

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    resultsBox.style.display = 'none';
    setLoading(true);
    const payload = buildPayload();

    // Basic validation: at least one symptom or age present
    const sumSymptoms = payload.fever + payload.cough + payload.headache + payload.fatigue +
                        payload.nausea + payload.chest_pain + payload.shortness + payload.confusion +
                        payload.swelling + payload.vision;
    if (sumSymptoms === 0 && !payload.age) {
      alert('Please select at least one symptom or enter age.');
      setLoading(false);
      return;
    }

    try {
      const res = await callBackend(payload);
      showResults(res);
    } catch (err) {
      console.error('Prediction error', err);
      alert('Prediction error: ' + err.message + '\n(If backend not running, start it: uvicorn backend.app:app --reload)');
    } finally {
      setLoading(false);
    }
  });

  form.addEventListener('reset', function() {
    resultsBox.style.display = 'none';
    analysisEl.innerHTML = '';
    treatmentEl.textContent = '';
    resultText.textContent = 'Predicted Condition: ';
    urgencyLabel.textContent = '';
    urgencyIndicator.classList.remove('urgency-high','urgency-medium','urgency-low');
    doctorRec.textContent = '';
  });

  // expose for debugging
  window.__RURAL_DISEASE__ = { buildPayload };
})();
