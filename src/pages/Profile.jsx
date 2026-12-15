
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { z } from "zod";

// Validate profile form fields
const profileSchema = z.object({
  fname: z.string().trim().min(1, "First name is required"),
  lname: z.string().trim().min(1, "Last name is required"),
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

    // Clear the error for the field being edited
    setErrors({
      ...errors,
      [name]: undefined,
    });
  };

  // Handle profile form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const result = profileSchema.safeParse(formData);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
  };

  // Handle cancel button
  const handleCancel = () => {
    setFormData({
      fname: user.fname,
      lname: user.lname,
      email: user.email,
    });

    setErrors({});
    setIsEditing(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>

      <p className="mt-2 text-sm text-slate-500">
        Manage your account information.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 max-w-2xl rounded-xl border border-slate-100 bg-white p-8 shadow-sm"
      >
        {/* Profile Header */}
        <div className="mb-8 flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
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
          <label className="mb-2 block text-sm font-medium text-slate-700">
            First Name
          </label>

          <input
            type="text"
            name="fname"
            value={formData.fname}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50"
          />

          {errors.fname && (
            <p className="mt-1 text-sm text-red-600">{errors.fname[0]}</p>
          )}
        </div>

        {/* Last Name */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Last Name
          </label>

          <input
            type="text"
            name="lname"
            value={formData.lname}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50"
          />

          {errors.lname && (
            <p className="mt-1 text-sm text-red-600">{errors.lname[0]}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email[0]}</p>
          )}
        </div>

        {/* Profile Actions */}
        <div className="flex justify-end gap-3 border-slate-100 pt-5">
          {!isEditing && (
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setIsEditing(true);
              }}
              className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Edit Profile
            </button>
          )}

          {isEditing && (
            <>
              <button
                type="button"
                onClick={handleCancel}
                className="cursor-pointer rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Save Changes
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export default Profile;
