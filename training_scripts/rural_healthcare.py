import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

data = pd.read_csv("symptoms_disease.csv")

X = data.drop("disease", axis=1)
y = data["disease"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = DecisionTreeClassifier()
model.fit(X_train, y_train)

joblib.dump(model, "rural_healthcare.pkl")
model = joblib.load("rural_healthcare.pkl")

medicines = {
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

print("Enter symptoms (1 = Yes, 0 = No):")

fever = int(input("Fever: "))
cough = int(input("Cough: "))
headache = int(input("Headache: "))
fatigue = int(input("Fatigue: "))
nausea = int(input("Nausea: "))
chest_pain = int(input("Chest Pain: "))
shortness = int(input("Shortness of Breath: "))
confusion = int(input("Confusion/Dizziness: "))
swelling = int(input("Swelling in Legs: "))
vision = int(input("Vision Problems: "))

user_data = [[fever, cough, headache, fatigue, nausea,
              chest_pain, shortness, confusion, swelling, vision]]

prediction = model.predict(user_data)[0]

print(f"\nPossible Disease: {prediction}")
print(f"Recommended Treatment: {medicines.get(prediction, 'Consult a doctor')}")

if prediction in ["Heart Attack", "Kidney Failure", "Stroke", "Malaria", "Typhoid", "Dengue"]:
    print("Immediate medical attention required.")
else:
    print("Basic medicines may help. Monitor symptoms.")
