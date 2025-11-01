import { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Legend
} from "recharts";

function App() {
  const [district, setDistrict] = useState("PUNE");
  const [data, setData] = useState(null);
  const [districts, setDistricts] = useState([]);

useEffect(() => {
  fetch("https://mgnrega-dashboard-re4i.onrender.com/api/districts")
    .then((res) => res.json())
    .then((list) => setDistricts(list.map((d) => d.district_name)));

  fetchData(district);
}, []);

const fetchData = async (name) => {
  const res = await fetch(`https://mgnrega-dashboard-re4i.onrender.com/api/districts/${name}`);
  const json = await res.json();
  setData(json);
};


  const handleDistrictChange = (e) => {
    setDistrict(e.target.value);
    fetchData(e.target.value);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] py-4 shadow-md">
        <h1 className="text-3xl font-bold text-center tracking-wide">
          🇮🇳 MGNREGA District Dashboard
        </h1>
        <p className="text-center text-gray-700 text-sm">
          Ministry of Rural Development, Government of India
        </p>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        {/* District Dropdown */}
        <div className="flex justify-center mb-6">
          <select
            value={district}
            onChange={handleDistrictChange}
            className="border border-gray-300 px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-[#138808]"
          >
            {districts.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {!data ? (
          <p className="text-center text-gray-500">Loading data...</p>
        ) : (
          <>
            {/* District Info */}
            <h2 className="text-center text-2xl font-semibold mb-6 text-[#333]">
              📍 {data.district_name}, {data.state_name}
            </h2>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              <div className="bg-white shadow-lg rounded-2xl p-4 border-t-4 border-[#FF9933] text-center">
                <h3 className="text-lg font-medium">👥 Beneficiaries</h3>
                <p className="text-2xl font-bold text-gray-700">
                  {data.data[data.data.length - 1].beneficiaries}
                </p>
              </div>
              <div className="bg-white shadow-lg rounded-2xl p-4 border-t-4 border-[#138808] text-center">
                <h3 className="text-lg font-medium">📅 Person-Days</h3>
                <p className="text-2xl font-bold text-gray-700">
                  {data.data[data.data.length - 1].person_days}
                </p>
              </div>
              <div className="bg-white shadow-lg rounded-2xl p-4 border-t-4 border-[#000080] text-center">
                <h3 className="text-lg font-medium">💰 Wages Paid</h3>
                <p className="text-2xl font-bold text-gray-700">
                  ₹{data.data[data.data.length - 1].wages_paid.toLocaleString()}
                </p>
              </div>
              <div className="bg-white shadow-lg rounded-2xl p-4 border-t-4 border-[#e63946] text-center">
                <h3 className="text-lg font-medium">⚠️ Pending Payments</h3>
                <p className="text-2xl font-bold text-gray-700">
                  ₹{data.data[data.data.length - 1].pending_payments.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Chart Section */}
            <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
              <h3 className="text-xl font-semibold mb-4 text-gray-800 text-center">
                📊 Monthly Performance Trends
              </h3>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={data.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="beneficiaries" stroke="#FF9933" strokeWidth={2} />
                  <Line type="monotone" dataKey="person_days" stroke="#138808" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 py-4 text-center text-gray-600 text-sm border-t">
        © {new Date().getFullYear()} MGNREGA Data Dashboard | Built with ❤️ for Bharat
      </footer>
    </div>
  );
}

export default App;
