
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { updateUser } from "../services/userService";

// Validate profile form fields
const profileSchema = z.object({
  fname: z.string().trim().min(1, "First name is required"),
  lname: z.string().trim().min(1, "Last name is required"),
  email: z.email("Please enter a valid email"),
});

function Profile() {
  const { user, token, setUser } = useAuth();

  const [errors, setErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [apiError, setApiError] = useState("");

  const [formData, setFormData] = useState({
    fname: user.fname,
    lname: user.lname,
    email: user.email,
  });

  // Update form data whenever an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: undefined,
    });

    // Clear API error when the user edits a field
    setApiError("");
  };

  // Handle profile form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear previous API error
    setApiError("");

    const result = profileSchema.safeParse(formData);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setIsSaving(true);

    try {
      // Send updated profile data to backend
      const { response, data } = await updateUser(token, user.id, result.data);

      if (!response.ok) {
        setApiError(data.message || "Failed to update profile");
        return;
      }

      // Update AuthContext and preserve the frontend user ID
      const updatedUser = {
        ...data.user,
        id: data.user._id,
      };

      setUser(updatedUser);

      // Update form with saved information
      setFormData({
        fname: updatedUser.fname,
        lname: updatedUser.lname,
        email: updatedUser.email,
      });

      setIsEditing(false);
      toast.success("Profile updated successfully");
    } catch (err) {
      setApiError("Something went wrong. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  // Handle cancel button
  const handleCancel = () => {
    setFormData({
      fname: user.fname,
      lname: user.lname,
      email: user.email,
    });

    setErrors({});
    setApiError("");
    setIsEditing(false);
  };

  const inputStyles =
    "w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50";

  return (
    <div className="w-full min-w-0">
      <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
        My Profile
      </h1>

      <p className="mt-2 text-sm text-slate-500">
        Manage your account information.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 w-full max-w-2xl rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:mt-8 sm:p-8"
      >
        {/* Profile Header */}
        <div className="mb-6 flex items-center gap-4 sm:mb-8 sm:gap-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white sm:h-16 sm:w-16 sm:text-2xl">
            {user.fname.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <h2 className="break-words text-base font-semibold text-slate-800 capitalize sm:text-lg">
              {user.fname} {user.lname}
            </h2>

            <p className="text-sm text-slate-500 capitalize">{user.role}</p>
          </div>
        </div>

        {/* API Error */}
        {apiError && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {apiError}
          </div>
        )}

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
            disabled={!isEditing || isSaving}
            className={inputStyles}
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
            disabled={!isEditing || isSaving}
            className={inputStyles}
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
            disabled={!isEditing || isSaving}
            className={inputStyles}
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email[0]}</p>
          )}
        </div>

        {/* Profile Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          {!isEditing && (
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setApiError("");
                setIsEditing(true);
              }}
              className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 sm:w-auto sm:py-2.5"
            >
              Edit Profile
            </button>
          )}

          {isEditing && (
            <>
              <button
                type="button"
                onClick={handleCancel}
                disabled={isSaving}
                className="w-full cursor-pointer rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 sm:w-auto sm:py-2.5"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:py-2.5"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export default Profile;