import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib

# Load dataset
data = pd.read_csv('Crop_recommendation.csv')

# Features and target
features = ['N','P','K','temperature','humidity','ph','rainfall']
X = data[features]

# Encode target (crop names)
crop_encoder = LabelEncoder()
y = crop_encoder.fit_transform(data['label'])

# Save crop encoder
joblib.dump(crop_encoder, 'crop_encoder.pkl')

# Train model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X, y)

# Save model
joblib.dump(model, 'crop_model.pkl')

print("Model trained and saved successfully!")
