import pandas as pd
import numpy as np

# Number of samples
n_samples = 1000

np.random.seed(42)

# Generate synthetic features
age = np.random.randint(18, 65, n_samples)
weight = np.random.randint(50, 100, n_samples)
hemoglobin = np.random.uniform(10, 17, n_samples)
blood_pressure = np.random.randint(90, 140, n_samples)
has_chronic_disease = np.random.randint(0, 2, n_samples)
last_donation_days = np.random.randint(0, 365, n_samples)
gender = np.random.randint(0, 2, n_samples)

# Simple formula for capability_percentage (synthetic)
capability_percentage = (
    0.4 * (age / 65) +
    0.3 * (weight / 100) +
    0.2 * (hemoglobin / 17) +
    0.05 * ((blood_pressure - 90) / 50) -
    0.1 * has_chronic_disease -
    0.05 * (last_donation_days < 90)
) * 100

# Clip values to 0-100%
capability_percentage = np.clip(capability_percentage, 0, 100)

# Create DataFrame
data = pd.DataFrame({
    "age": age,
    "weight": weight,
    "hemoglobin": hemoglobin,
    "blood_pressure": blood_pressure,
    "has_chronic_disease": has_chronic_disease,
    "last_donation_days": last_donation_days,
    "gender": gender,
    "capability_percentage": capability_percentage
})

# Save dataset
data.to_csv("blood_donation_dataset.csv", index=False)
print("Dataset created successfully!")
print(data.head())
