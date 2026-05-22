import { useState } from "react";
import Head from "next/head";

export default function PrescriptionRequest() {
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    dob: "",
    email: "",
    phone: "",
    message: "",
    collection: "",
    file: null,
    consent: false
  });

  const correctPassword = "ChopSuey132*"; // 🔒 Change this

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === correctPassword) {
      setAuthorized(true);
    } else {
      alert("Incorrect password");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted! (Currently not connected to backend)");
  };

  if (!authorized) {
    return (
      <>
        <Head>
          <title>Private Access</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen flex items-center justify-center bg-[#F8F5EF]">
          <form onSubmit={handlePasswordSubmit} className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">
            <h2 className="text-2xl font-semibold mb-6 text-center">Enter Password</h2>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full p-3 mb-4 border rounded-lg"
            />
            <button type="submit" className="w-full py-3 bg-[#7A5C3E] text-white rounded-lg hover:bg-[#5E4630]">Access Page</button>
          </form>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Prescription Request (Private)</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="min-h-screen bg-[#F8F5EF] py-16 px-6 md:px-12">
        <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-lg">
          <h1 className="text-3xl font-semibold mb-6">Prescription Request Form</h1>
          <p className="mb-8">Please fill out the form below and upload a photo or PDF of your prescription. This form is private and will only be received by Clontarf Pharmacy.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block mb-1 font-medium">Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full p-3 border rounded-lg" />
            </div>

            <div>
              <label className="block mb-1 font-medium">Address</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} required className="w-full p-3 border rounded-lg" />
            </div>

            <div>
              <label className="block mb-1 font-medium">Date of Birth</label>
              <input type="date" name="dob" value={formData.dob} onChange={handleChange} required className="w-full p-3 border rounded-lg" />
            </div>

            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-3 border rounded-lg" />
            </div>

            <div>
              <label className="block mb-1 font-medium">Phone Number</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full p-3 border rounded-lg" />
            </div>

            <div>
              <label className="block mb-1 font-medium">Message / Instructions</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows="4" className="w-full p-3 border rounded-lg" />
            </div>

            <div>
              <label className="block mb-1 font-medium">Preferred Collection Date/Time</label>
              <input type="datetime-local" name="collection" value={formData.collection} onChange={handleChange} className="w-full p-3 border rounded-lg" />
            </div>

            <div>
              <label className="block mb-1 font-medium">Upload Prescription (JPG, PNG, PDF)</label>
              <input type="file" name="file" accept=".jpg,.jpeg,.png,.pdf" onChange={handleChange} required className="w-full" />
            </div>

            <div className="flex items-center">
              <input type="checkbox" name="consent" checked={formData.consent} onChange={handleChange} required className="mr-2" />
              <label className="text-sm">I consent to Clontarf Pharmacy processing my personal and health information for the purpose of dispensing my prescription.</label>
            </div>

            <button type="submit" disabled className="w-full py-3 bg-[#7A5C3E] text-white rounded-lg cursor-not-allowed">Submit (Currently Disabled)</button>
            <p className="text-xs italic text-gray-500 mt-2">Form is currently disabled and will be connected to a secure email system later.</p>
          </form>
        </div>
      </div>
    </>
  );
}