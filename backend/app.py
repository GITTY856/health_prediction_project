from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict, Any
import joblib
import pandas as pd
import numpy as np
from fastapi.middleware.cors import CORSMiddleware
import json
import os

# utils
from .utils.model_loader import load_model_any
from .utils.advice import copd_advice, diabetes_advice, rural_disease_advice  # ensure advice functions exist

# ---------------------------
# App initialization & config
# ---------------------------
ROOT = os.path.dirname(os.path.abspath(__file__))

app = FastAPI(title="Health Prediction Backend")

# Allow local frontend to call API during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to your domain for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load fields mapping (frontend->model column names)
FIELDS_JSON_PATH = os.path.join(ROOT, "fields.json")
if os.path.exists(FIELDS_JSON_PATH):
    with open(FIELDS_JSON_PATH, "r") as f:
        FIELDS_MAP = json.load(f)
else:
    FIELDS_MAP = {}

# ---------------------------
# Load COPD model (expecting tuple or dict style)
# ---------------------------
COPD_PICKLE = os.path.join(ROOT, "..", "models", "manual_copd_model.pkl")
tree = enc = scaler = le = cat_cols = num_cols = None
if os.path.exists(COPD_PICKLE):
    try:
        obj = load_model_any(COPD_PICKLE)
        # load_model_any returns dict keys: 'model','scaler','enc','le','cat_cols','num_cols'
        tree = obj.get('model')
        enc = obj.get('enc')
        scaler = obj.get('scaler')
        le = obj.get('le')
        cat_cols = obj.get('cat_cols')
        num_cols = obj.get('num_cols')
    except Exception as e:
        # If it wasn't saved in that tolerant format, try joblib.load directly
        try:
            raw = joblib.load(COPD_PICKLE)
            # expect tuple: (tree, enc, scaler, le, cat_cols, num_cols)
            if isinstance(raw, (list, tuple)) and len(raw) >= 6:
                tree, enc, scaler, le, cat_cols, num_cols = raw[:6]
            else:
                # leave as None, will raise on request
                tree = enc = scaler = le = cat_cols = num_cols = None
        except Exception:
            tree = enc = scaler = le = cat_cols = num_cols = None

# ---------------------------
# Load Diabetes model (tolerant loader)
# ---------------------------
DIABETES_PICKLE = os.path.join(ROOT, "..", "models", "diabetes.pkl")
if not os.path.exists(DIABETES_PICKLE):
    alt = os.path.join(ROOT, "..", "models", "logistic_model.pkl")
    DIABETES_PICKLE = alt if os.path.exists(alt) else DIABETES_PICKLE

diab_obj = None
if os.path.exists(DIABETES_PICKLE):
    try:
        diab_obj = load_model_any(DIABETES_PICKLE)
    except Exception:
        try:
            raw = joblib.load(DIABETES_PICKLE)
            diab_obj = {'raw': raw, 'model': raw if not isinstance(raw, (list, tuple)) else raw[0], 'scaler': raw[1] if isinstance(raw, (list, tuple)) and len(raw) > 1 else None}
        except Exception:
            diab_obj = None

# ---------------------------
# Load Rural disease model (symptom-based)
# ---------------------------
RURAL_PICKLE = os.path.join(ROOT, "..", "models", "rural_healthcare.pkl")
_rural_model = None
if os.path.exists(RURAL_PICKLE):
    try:
        _rural_model = joblib.load(RURAL_PICKLE)
    except Exception:
        _rural_model = None

# ---------------------------
# Request schemas
# ---------------------------
class COPDRequest(BaseModel):
    data: Dict[str, Any]

class DiabetesRequest(BaseModel):
    data: Dict[str, Any]

class DiseaseRequest(BaseModel):
    data: Dict[str, Any]

# ---------------------------
# COPD endpoint
# ---------------------------
@app.post("/predict/copd")
def predict_copd(req: COPDRequest):
    if tree is None or scaler is None:
        raise HTTPException(status_code=500, detail="COPD model not loaded. Check models/manual_copd_model.pkl")

    payload = req.data

    model_cat_cols = cat_cols or []
    model_num_cols = num_cols or []
    expected_cols = list(model_cat_cols) + list(model_num_cols)

    row = {}

    for col in expected_cols:
        frontend_key = FIELDS_MAP.get(col, col.lower())
        val = payload.get(frontend_key)
        # try alt keys
        if val is None:
            alt_keys = [frontend_key, f"copd-{frontend_key}", frontend_key.replace("_", ""), frontend_key.replace(" ", ""), col, col.lower()]
            for ak in alt_keys:
                if ak in payload:
                    val = payload[ak]; break
        if col in model_cat_cols and isinstance(val, bool):
            val = "Yes" if val else "No"
        if col in model_num_cols:
            try:
                if val is None or (isinstance(val, str) and val.strip() == ""):
                    row[col] = np.nan
                else:
                    row[col] = float(val)
            except Exception:
                raise HTTPException(status_code=400, detail=f"Field {col} expects numeric value. Received: {val}")
        else:
            row[col] = val if (val is not None) else ""

    df = pd.DataFrame([row], columns=expected_cols)

    if enc is not None and len(model_cat_cols) > 0:
        X_cat = enc.transform(df[model_cat_cols])
    else:
        X_cat = np.empty((len(df), 0))

    X_num = scaler.transform(df[model_num_cols])
    X_processed = np.hstack([X_cat, X_num])

    try:
        pred_label_index = int(tree.predict(X_processed)[0])
        pred_label = le.inverse_transform([pred_label_index])[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

    recommendation = copd_advice(pred_label)

    return {
        "severity": str(pred_label),
        "recommendation": recommendation,
        "raw_prediction_index": pred_label_index
    }

# ---------------------------
# Diabetes endpoint
# ---------------------------
@app.post("/predict/diabetes")
def predict_diabetes(req: DiabetesRequest):
    if diab_obj is None or diab_obj.get('model') is None:
        raise HTTPException(status_code=500, detail="Diabetes model not loaded. Check models/ folder.")

    payload = req.data

    feature_names = ['Glucose','BloodPressure','SkinThickness','Insulin','BMI','DiabetesPedigreeFunction','Age']
    mapping = {
        'Glucose': 'glucose',
        'BloodPressure': 'bloodPressure',
        'SkinThickness': 'skinThickness',
        'Insulin': 'insulin',
        'BMI': 'bmi',
        'DiabetesPedigreeFunction': 'diabetesPedigreeFunction',
        'Age': 'age'
    }

    row = []
    for feat in feature_names:
        key = mapping.get(feat, feat).lower()
        val = payload.get(key)
        if val is None:
            val = payload.get(mapping.get(feat))
        if val is None:
            for pk in payload.keys():
                if pk.lower() == key:
                    val = payload[pk]; break
        try:
            row.append(float(val))
        except Exception:
            raise HTTPException(status_code=400, detail=f"Field {key} missing or not numeric: {val}")

    X = np.array(row).reshape(1, -1)
    model = diab_obj.get('model')
    scaler = diab_obj.get('scaler')

    if scaler is not None:
        Xs = scaler.transform(X)
    else:
        Xs = X

    try:
        proba = float(model.predict_proba(Xs)[0, 1])
        pred = int(proba >= 0.5)
    except Exception as e:
        try:
            pred = int(model.predict(Xs)[0])
            proba = None
        except Exception as ex:
            raise HTTPException(status_code=500, detail=f"Model prediction failed: {str(e)} / {str(ex)}")

    recommendation = diabetes_advice(pred, proba)

    return {
        "predicted": bool(pred),
        "probability": proba,
        "recommendation": recommendation
    }

# ---------------------------
# Rural disease endpoint
# ---------------------------
@app.post("/predict/disease")
def predict_disease(req: DiseaseRequest):
    if _rural_model is None:
        raise HTTPException(status_code=500, detail="Rural disease model not found/loaded.")

    payload = req.data
    features = ['fever','cough','headache','fatigue','nausea','chest_pain','shortness','confusion','swelling','vision']

    X = []
    for f in features:
        v = payload.get(f, 0)
        try:
            X.append(int(v))
        except Exception:
            raise HTTPException(status_code=400, detail=f"Field {f} must be 0 or 1. Got {v}")

    X = np.array(X).reshape(1, -1)
    try:
        pred = _rural_model.predict(X)[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

    treatments = {
        "Flu": "Paracetamol, Cough Syrup, Warm fluids, Rest",
        "Malaria": "Antimalarial tablets, Hydration, Doctor consult",
        "Cold": "Steam inhalation, Ginger tea, Cough Syrup",
        "Typhoid": "Antibiotics, Hydration, Soft diet",
        "Heart Attack": "Aspirin, Immediate hospitalization",
        "Kidney Failure": "Low-salt diet, Avoid painkillers, Dialysis may be required",
        "Stroke": "Immediate hospitalization, Blood thinner medicines",
        "Dengue": "Paracetamol, Hydration, Platelet monitoring",
        "Bronchitis": "Cough Syrup, Inhaler, Warm fluids",
        "Food Poisoning": "ORS, Hydration, Light diet"
    }

    treatment = treatments.get(pred, "Consult a doctor for diagnosis and treatment.")
    high_urgency_list = {"Heart Attack","Kidney Failure","Stroke","Malaria","Typhoid","Dengue"}
    urgency = "high" if pred in high_urgency_list else "low"

    symptom_map = {
        'fever':'Fever','cough':'Cough','headache':'Headache','fatigue':'Fatigue','nausea':'Nausea',
        'chest_pain':'Chest Pain','shortness':'Shortness of Breath','confusion':'Confusion/Dizziness','swelling':'Swelling in legs','vision':'Vision problems'
    }
    analysis = []
    for f in features:
        if int(payload.get(f,0)) == 1:
            analysis.append(f"{symptom_map.get(f,f)} present")

    if not analysis:
        analysis = ["No symptoms selected - model predicted based on defaults."]

    doctor_advice = rural_disease_advice(pred, urgency) if 'rural_disease_advice' in globals() else ("Seek immediate medical attention." if urgency == "high" else "Monitor symptoms and consult if they worsen.")

    return {
        "prediction": str(pred),
        "treatment": treatment,
        "urgency": urgency,
        "analysis": analysis,
        "doctor_advice": doctor_advice
    }
