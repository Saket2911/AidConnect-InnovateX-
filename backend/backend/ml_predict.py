import sys
import json
import pandas as pd
import joblib

# Load trained ML model
model = joblib.load("ml_model.pkl")

# Read input from Node.js
input_json = json.loads(sys.argv[1])
df = pd.DataFrame([input_json])

# Predict capability
pred = model.predict(df)
print(round(pred[0], 2))
