import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

const MyDonations = () => {
    const [donations, setDonations] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        const fetchDonations = async () => {
            try {
                const res = await axios.get(
                    `http://localhost:5000/api/requests/my-blood-donations/${user.id}`
                );
                setDonations(res.data.donations || []);
            } catch (err) {
                toast.error(err.response?.data?.message || "Failed to fetch donations");
                console.error(err);
            }
        };

        if (user?.id) fetchDonations();
    }, []);

    return (
        <div className="p-6 min-h-screen bg-gray-100">
            <h2 className="text-3xl font-bold mb-6 text-center">My Donations</h2>
            {donations.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="w-full border border-gray-300 bg-white rounded">
                        <thead className="bg-gray-100">
                            <tr className="text-center">
                                <th className="border p-2">Type</th>
                                <th className="border p-2">Quantity</th>
                                <th className="border p-2">Patient</th>
                                <th className="border p-2">Phone</th>
                                <th className="border p-2">Status</th>
                                <th className="border p-2">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {donations.map((donation) => (
                                <tr key={donation._id} className="text-center">
                                    <td className="border p-2">{donation.type}</td>
                                    <td className="border p-2">{donation.quantity || "—"}</td>
                                    <td className="border p-2">{donation.patient?.name || "—"}</td>
                                    <td className="border p-2">{donation.phone || "—"}</td>
                                    <td className="border p-2">{donation.status}</td>
                                    <td className="border p-2">
                                        {new Date(donation.date).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p className="text-center text-gray-600">No donations found.</p>
            )}
        </div>
    );
};

export default MyDonations;
