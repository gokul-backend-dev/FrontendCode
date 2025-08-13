//@ts-check
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  User,
  Mail,
  Shield,
  Save,
  Phone,
  Edit2,
  CircleUser,
  Lock,
} from "lucide-react";

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const coverImage =
    "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?w=800";

  const [formData, setFormData] = useState({
    firstName: user?.firstName,
    lastName: user?.lastName,
    email: user?.email,
    password: user?.password,
    phone: user?.phone,
    role: user?.role,
    profileImage: user?.avatar,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSavePersonal = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const updateData = {
        ...formData,
      };
      const result = await updateProfile(user.id, updateData);
      if (result.success) {
        setSuccess("Personal information updated successfully");
        setIsEditingPersonal(false);
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error || "Failed to update personal information");
      }
    } catch (err) {
      setError("An error occurred while updating personal information");
    }
  };

  const handleCancel = (section) => {
    if (section === "personal") {
      setIsEditingPersonal(false);
    } else if (section === "address") {
    }
    setError("");
    setSuccess("");
    setFormData({
      firstName: user?.firstName,
      lastName: user?.lastName,
      email: user?.email,
      password: user?.password,
      phone: user?.phone,
      role: user?.role,
      profileImage: user?.avatar,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Cover Section */}
      <div
        className="relative bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl text-white p-8 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.8), rgba(20, 184, 166, 0.8)), url(${coverImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="relative">
            {user?.avatar ? (
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <CircleUser className="size-20" />
            )}
          </div>

          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-1">
              {formData.firstName} {formData.lastName}
            </h1>
            <p className="text-blue-100 mb-2">{formData.email}</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium backdrop-blur-sm uppercase">
                {formData.role} Account
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          {success}
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Personal Information Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Personal Information
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Update your account details and preferences
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {!isEditingPersonal ? (
                <button
                  onClick={() => setIsEditingPersonal(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                >
                  <Edit2 className="h-4 w-4" />
                  <span>Edit</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleCancel("personal")}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSavePersonal}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name
              </label>
              {isEditingPersonal ? (
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              ) : (
                <div className="flex items-center py-3">
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-900">{formData.firstName}</span>
                </div>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name
              </label>
              {isEditingPersonal ? (
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              ) : (
                <div className="flex items-center py-3">
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-900">{formData.lastName}</span>
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              {isEditingPersonal ? (
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              ) : (
                <div className="flex items-center py-3">
                  <Mail className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-900">{formData.email}</span>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              {isEditingPersonal ? (
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              ) : (
                <div className="flex items-center py-3">
                  <Lock className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-900">
                    {formData.password ? "*******" : null}
                  </span>
                </div>
              )}
            </div>
            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              {isEditingPersonal ? (
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              ) : (
                <div className="flex items-center py-3">
                  <Phone className="h-5 w-5 text-gray-400 mr-3" />
                  <span className="text-gray-900">{formData.phone}</span>
                </div>
              )}
            </div>

            {/* User Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                User Role
              </label>
              <div className="flex items-center py-3">
                <Shield className="h-5 w-5 text-gray-400 mr-3" />
                <span className="text-gray-900 capitalize">
                  {formData.role}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
