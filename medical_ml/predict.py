import pickle

# Load models
with open("disease_model.pkl", "rb") as file:
    disease_model = pickle.load(file)

with open("symptoms_vectorizer.pkl", "rb") as file:
    symptoms_vectorizer = pickle.load(file)

with open("medicine_model.pkl", "rb") as file:
    medicine_model = pickle.load(file)

with open("disease_vectorizer.pkl", "rb") as file:
    disease_vectorizer = pickle.load(file)

# Predict disease from symptoms
def predict_disease(symptoms_text):
    vector = symptoms_vectorizer.transform([symptoms_text])
    prediction = disease_model.predict(vector)
    return prediction[0]

# Predict medicine from disease
def predict_medicine(disease_text):
    vector = disease_vectorizer.transform([disease_text])
    prediction = medicine_model.predict(vector)
    return prediction[0]


# Test
symptoms_input = input("Enter symptoms: ")
predicted_disease = predict_disease(symptoms_input)

print("Predicted Disease:", predicted_disease)

predicted_medicine = predict_medicine(predicted_disease)

print("Suggested Medicine:", predicted_medicine)