import sys
import json
import pandas as pd
import joblib

model = joblib.load("ml_model.pkl")

input_json = json.loads(sys.argv[1])
df = pd.DataFrame([input_json])

pred = model.predict(df)
print(round(pred[0], 2))
