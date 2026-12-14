import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { z } from "zod";

// Validate profile form fields
const profileSchema = z.object({
  fname: z.string().min(1, "First name is required"),
  lname: z.string().min(1, "Last name is required"),
  email: z.email("Please enter a valid email"),
});

function Profile() {
  // Get logged-in user information from AuthContext
  const { user } = useAuth();

  // Store validation errors for each field
  const [errors, setErrors] = useState({});

  // Store profile form values
  const [formData, setFormData] = useState({
    fname: user.fname,
    lname: user.lname,
    email: user.email,
  });

  // Track whether the user is editing their profile
  const [isEditing, setIsEditing] = useState(false);

  // Update form data whenever an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle profile form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Check form data against validation schema
    const result = profileSchema.safeParse(formData);

    if (!result.success) {
      // Convert Zod errors into field-specific errors
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    // Clear previous validation errors
    setErrors({});

    console.log(formData);
  };

  // Handle cancel btn
  const handleCancel = () => {
    setFormData({
      fname: user.fname,
      lname: user.lname,
      email: user.email,
    });
    setIsEditing(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>

      <p className="text-slate-500 mt-2">Manage your account information.</p>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-sm mt-8 max-w-2xl"
      >
        {/* Profile Header */}
        <div className="flex items-center gap-5 mb-8">
          <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
            {user.fname.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-800 capitalize">
              {user.fname} {user.lname}
            </h2>

            <p className="text-sm text-slate-500 capitalize">{user.role}</p>
          </div>
        </div>

        {/* First Name */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            First Name
          </label>

          <input
            type="text"
            name="fname"
            value={formData.fname}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100 disabled:cursor-not-allowed"
          />
          {errors.fname && (
            <p className="text-red-500 text-sm mt-1">{errors.fname[0]}</p>
          )}
        </div>

        {/* Last Name */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Last Name
          </label>

          <input
            type="text"
            name="lname"
            value={formData.lname}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100 disabled:cursor-not-allowed"
          />
          {errors.lname && (
            <p className="text-red-500 text-sm mt-1">{errors.lname[0]}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100 disabled:cursor-not-allowed"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>
          )}
        </div>

        {/* Save */}
        <div className="flex justify-end gap-3">
          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
            >
              Edit Profile
            </button>
          )}
          {isEditing && (
            <button
              type="button"
              onClick={handleCancel}
              className="border border-slate-300 hover:bg-slate-100 text-slate-700 px-6 py-3 rounded-lg font-medium"
            >
              Cancel
            </button>
          )}

          {isEditing && (
            <button
              type="submit"
              disabled={!isEditing}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Changes
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default Profile;
