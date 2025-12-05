import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
import pickle

# 1. Load dataset
df = pd.read_csv("symptoms_dataset.csv")

# 2. Clean missing values (important!)
df['symptoms'] = df['symptoms'].fillna("unknown")
df['causes'] = df['causes'].fillna("unknown")
df['medicine'] = df['medicine'].fillna("unknown")
df = df.dropna(subset=['disease'])  # disease must not be empty

# 3. Train Model 1 — Predict Disease from Symptoms
vectorizer_symptoms = CountVectorizer()
X_symptoms = vectorizer_symptoms.fit_transform(df['symptoms'])
y_disease = df['disease']

disease_model = MultinomialNB()
disease_model.fit(X_symptoms, y_disease)

# Save model
with open("disease_model.pkl", "wb") as file:
    pickle.dump(disease_model, file)

with open("symptoms_vectorizer.pkl", "wb") as file:
    pickle.dump(vectorizer_symptoms, file)

print("Disease prediction model trained.")

# 4. Train Model 2 — Predict Medicine from Disease
vectorizer_disease = CountVectorizer()
X_disease = vectorizer_disease.fit_transform(df['disease'])
y_medicine = df['medicine']

medicine_model = MultinomialNB()
medicine_model.fit(X_disease, y_medicine)

# Save model
with open("medicine_model.pkl", "wb") as file:
    pickle.dump(medicine_model, file)

with open("disease_vectorizer.pkl", "wb") as file:
    pickle.dump(vectorizer_disease, file)

print("Medicine prediction model trained.")

print("Training completed successfully!")