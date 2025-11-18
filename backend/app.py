from flask import Flask, request, jsonify
import pandas as pd
import joblib
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # <-- Allow all origins

# Load model and encoder
model = joblib.load('crop_model.pkl')
crop_encoder = joblib.load('crop_encoder.pkl')

@app.route('/predict', methods=['POST'])
def predict_crop():
    data = request.get_json()
    try:
        features = ['N','P','K','temperature','humidity','ph','rainfall']
        input_data = [[
            float(data['N']),
            float(data['P']),
            float(data['K']),
            float(data['temperature']),
            float(data['humidity']),
            float(data['ph']),
            float(data['rainfall'])
        ]]
        df = pd.DataFrame(input_data, columns=features)
        prediction_index = model.predict(df)[0]
        crop_name = crop_encoder.inverse_transform([prediction_index])[0]
        return jsonify({"recommended_crop": crop_name})
    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == '__main__':
    app.run(debug=True)
