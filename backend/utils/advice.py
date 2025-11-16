def copd_advice(pred_label: str) -> str:
    lab = str(pred_label).lower()
    if "mild" in lab:
        return "Mild COPD — early stage. Avoid smoking, practice breathing exercises, keep air clean, follow-up regularly with a pulmonologist."
    elif "moderate" in lab:
        return "Moderate COPD — continue medications and pulmonary rehab; consider bronchodilators and regular monitoring by a pulmonologist."
    elif "severe" in lab and "very" not in lab:
        return "Severe COPD — inhaler therapy and close pulmonologist follow-up recommended. Monitor oxygen saturation and symptoms."
    elif "very severe" in lab or "very" in lab and "severe" in lab:
        return "Very Severe COPD — may need oxygen therapy and intensive management. Seek specialist care urgently."
    else:
        return "COPD stage unclear — consult a pulmonologist for detailed assessment."
def diabetes_advice(pred_label: int, prob: float = None) -> str:
    if pred_label == 1:
        if prob is not None:
            return f"Likely diabetes (probability {round(prob*100,1)}%). See an Endocrinologist. Lifestyle changes, diet, and medication may be required."
        return "Likely diabetes. See an Endocrinologist."
    else:
        if prob is not None:
            return f"Low probability of diabetes ({round(prob*100,1)}%). Maintain healthy lifestyle and re-check periodically."
        return "Low probability of diabetes. Maintain healthy lifestyle."
def rural_disease_advice(condition: str, urgency: str):
    condition = (condition or "").lower()

    if urgency == "high":
        return "Immediate medical attention recommended. Visit the nearest hospital or emergency service."

    if "flu" in condition:
        return "Rest, drink warm fluids, take paracetamol, and monitor symptoms."
    if "cold" in condition:
        return "Stay hydrated, inhalation steam, home remedies help."
    if "malaria" in condition:
        return "Start antimalarial medication and consult a doctor quickly."
    if "typhoid" in condition:
        return "Soft diet, hydration, and antibiotics prescribed by a doctor."
    if "bronchitis" in condition:
        return "Use inhalers if recommended, avoid cold air, rest well."
    if "food poisoning" in condition:
        return "Drink ORS, avoid heavy food, hydrate deeply."

    return "Monitor symptoms and consult a doctor if condition worsens."
