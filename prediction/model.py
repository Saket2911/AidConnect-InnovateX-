from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score
import pandas as pd
import joblib

# Load dataset
data = pd.read_csv("blood_donation_dataset.csv")

# Features and target
X = data.drop("capability_percentage", axis=1)
y = data["capability_percentage"]

# Split into train and test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
model = LinearRegression()
model.fit(X_train, y_train)

# Predict
y_pred = model.predict(X_test)

# Evaluate
print("MSE:", mean_squared_error(y_test, y_pred))
print("R2 Score:", r2_score(y_test, y_pred))

# Predict capability for a new person
new_person = pd.DataFrame({
    "age": [30],
    "weight": [70],
    "hemoglobin": [14],
    "blood_pressure": [120],
    "has_chronic_disease": [0],
    "last_donation_days": [100],
    "gender": [0]
})

predicted_capability = model.predict(new_person)
print("Predicted capability to donate blood:", predicted_capability[0])

# Add to model.py at the end


# Save the trained model
joblib.dump(model, "ml_model.pkl")
print("Model saved as ml_model.pkl")
