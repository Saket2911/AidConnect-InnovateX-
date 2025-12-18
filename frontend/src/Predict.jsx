import React, { useState } from "react";
import axios from "axios";

const Predict = () => {
    const [formData, setFormData] = useState({
        age: "",
        weight: "",
        hemoglobin: "",
        blood_pressure: "",
        has_chronic_disease: "",
        last_donation_days: "",
        gender: "",
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post("http://localhost:5000/predict", formData);
            setResult(response.data.capability_percentage);
        } catch (err) {
            console.error("API Error:", err);
            setResult("Error during prediction");
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-200 flex items-center justify-center p-6">
            <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-2xl">
                <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
                    Blood Donation Capability Predictor
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Age */}
                    <div>
                        <label className="block font-medium text-gray-700 mb-1">Age</label>
                        <input
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div>

                    {/* Weight */}
                    <div>
                        <label className="block font-medium text-gray-700 mb-1">Weight (kg)</label>
                        <input
                            type="number"
                            name="weight"
                            value={formData.weight}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div>

                    {/* Hemoglobin */}
                    <div>
                        <label className="block font-medium text-gray-700 mb-1">Hemoglobin (g/dL)</label>
                        <input
                            type="number"
                            step="0.1"
                            name="hemoglobin"
                            value={formData.hemoglobin}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div>

                    {/* Blood Pressure */}
                    <div>
                        <label className="block font-medium text-gray-700 mb-1">Blood Pressure (mmHg)</label>
                        <input
                            type="number"
                            name="blood_pressure"
                            value={formData.blood_pressure}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div>

                    {/* Chronic Disease */}
                    <div>
                        <label className="block font-medium text-gray-700 mb-1">Has Chronic Disease?</label>
                        <select
                            name="has_chronic_disease"
                            value={formData.has_chronic_disease}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        >
                            <option value="">Select</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                    </div>

                    {/* Last Donation Days */}
                    <div>
                        <label className="block font-medium text-gray-700 mb-1">Days Since Last Donation</label>
                        <input
                            type="number"
                            name="last_donation_days"
                            value={formData.last_donation_days}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block font-medium text-gray-700 mb-1">Gender</label>
                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300 disabled:opacity-50"
                            disabled={loading}
                        >
                            {loading ? "Predicting..." : "Predict Capability %"}
                        </button>
                    </div>
                </form>

                {/* Result */}
                {result !== null && (
                    <div className="mt-8 p-4 bg-green-100 border border-green-300 rounded-xl text-center text-xl font-bold text-green-800 shadow-md">
                        Predicted Donation Capability: {result} %
                    </div>
                )}
            </div>
        </div>
    );
};

export default Predict;
