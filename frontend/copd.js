// copd.js — updated to call backend API for real predictions

(() => {
  // Backend URL — change if your backend runs on a different host/port
  const BACKEND_URL = (() => {
    // prefer same host, port 8000 default used in instructions
    const host = window.location.hostname || "localhost";
    return `http://${host}:8000/predict/copd`;
  })();

  const form = document.getElementById('copd-form');
  const resultsBox = document.getElementById('copd-results');
  const severityEl = document.getElementById('copd-severity-result');
  const recEl = document.getElementById('copd-recommendation');
  const submitBtn = form.querySelector('button[type="submit"]') || document.querySelector('.submit-btn');

  function readCheckbox(id) {
    const el = document.getElementById(id);
    return el ? el.checked : false;
  }

  function readValue(id) {
    const el = document.getElementById(id);
    if (!el) return '';
    // prefer numeric if it looks numeric
    const v = el.value;
    if (v === '') return '';
    const n = Number(v);
    return Number.isFinite(n) ? n : v;
  }

  function buildPayload() {
    // Keep keys matching fields.json / frontend ids mapping
    return {
      age: readValue('copd-age'),
      gender: readValue('copd-gender'),
      packHistory: readValue('copd-packhistory'),
      mwt1: readValue('copd-mwt1'),
      mwt2: readValue('copd-mwt2'),
      mwt1Best: readValue('copd-mwt1best'),
      fev1: readValue('copd-fev1'),
      fev1Pred: readValue('copd-fev1pred'),
      fvc: readValue('copd-fvc'),
      fvcPred: readValue('copd-fvcpred'),
      cat: readValue('copd-cat'),
      had: readValue('copd-had'),
      sgrq: readValue('copd-sgrq'),
      ageQuartiles: readValue('copd-agequartiles'),
      copdStatus: readValue('copd-copd'),
      smoking: readValue('copd-smoking'),

      // checkboxes (booleans) — backend loader handles boolean or maps to Yes/No if needed
      diabetes: readCheckbox('copd-diabetes'),
      muscular: readCheckbox('copd-muscular'),
      hypertension: readCheckbox('copd-hypertension'),
      atrialFib: readCheckbox('copd-atrialfib'),
      ihd: readCheckbox('copd-ihd')
    };
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    if (loading) {
      submitBtn.dataset.original = submitBtn.textContent;
      submitBtn.textContent = 'Predicting...';
    } else {
      submitBtn.textContent = submitBtn.dataset.original || 'Predict COPD Severity';
    }
  }

  async function callBackend(payload) {
    const body = { data: payload };
    const resp = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!resp.ok) {
      // attempt to parse error details
      let detail = `HTTP ${resp.status}`;
      try {
        const j = await resp.json();
        if (j && j.detail) detail = j.detail;
      } catch (_) {}
      throw new Error(detail);
    }
    return resp.json();
  }

  // local fallback (if backend unreachable) — keeps UX working
  function fallbackPredict() {
    const severityLevels = ['Mild', 'Moderate', 'Severe', 'Very Severe'];
    return {
      severity: severityLevels[Math.floor(Math.random() * severityLevels.length)],
      recommendation: 'Demo recommendation: backend not available — this is a fallback result.'
    };
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    resultsBox.style.display = 'none';
    severityEl.textContent = '';
    recEl.textContent = '';

    const payload = buildPayload();
    // basic validation: require age and fev1 (adjust as needed)
    if (payload.age === '' || payload.fev1 === '') {
      alert('Please provide Age and FEV1 (important fields).');
      return;
    }

    setLoading(true);

    try {
      let result;
      try {
        result = await callBackend(payload);
      } catch (err) {
        console.warn('Backend call failed, using fallback:', err);
        // Ask user whether they'd like fallback; for now we show fallback automatically
        result = fallbackPredict();
      }

      // Show results
      severityEl.textContent = `Severity: ${result.severity}`;
      recEl.textContent = result.recommendation || result.recommendation || 'No recommendation provided.';
      resultsBox.style.display = 'block';
      resultsBox.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      console.error('Prediction error:', err);
      alert('Prediction error: ' + (err.message || err));
    } finally {
      setLoading(false);
    }
  });

  // Hide results on reset
  form.addEventListener('reset', function () {
    resultsBox.style.display = 'none';
    severityEl.textContent = '';
    recEl.textContent = '';
  });

  // optional: expose helper for dev console
  window.__COPD__ = {
    buildPayload,
    callBackend,
    fallbackPredict
  };
})();
