"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { useProfile, useUpdateProfile, useChangePassword } from "@/hooks/api";
import useAuth from "@/hooks/useAuth";
import {
  Input,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  LoadingState,
  ErrorState,
} from "@/components/ui";

/**
 * Settings Page
 * User profile and account settings management
 */
export default function SettingsPage() {
  const { user: authUser } = useAuth();

  // Profile form state
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
  });

  // Password form state
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordErrors, setPasswordErrors] = useState({});

  // Fetch profile
  const { data: profile, isLoading, error } = useProfile();

  // Mutations
  const updateProfile = useUpdateProfile();
  const changePassword = useChangePassword();

  // Populate form when profile loads
  useEffect(() => {
    if (profile) {
      setProfileData({
        name: profile.name || "",
        email: profile.email || "",
      });
    } else if (authUser) {
      // Fallback to auth context user
      setProfileData({
        name: authUser.name || "",
        email: authUser.email || "",
      });
    }
  }, [profile, authUser]);

  // Handle profile change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle password change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle profile submit
  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateProfile.mutateAsync(profileData);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Failed to update profile:", error);
      alert("Failed to update profile. Please try again.");
    }
  };

  // Validate password form
  const validatePasswordForm = () => {
    const newErrors = {};

    if (!passwordData.currentPassword) {
      newErrors.currentPassword = "Current password is required";
    }

    if (!passwordData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (passwordData.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setPasswordErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle password submit
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (!validatePasswordForm()) {
      return;
    }

    try {
      await changePassword.mutateAsync({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      // Clear form
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      alert("Password changed successfully!");
    } catch (error) {
      console.error("Failed to change password:", error);
      alert("Failed to change password. Please check your current password.");
    }
  };

  // Loading state
  if (isLoading) {
    return <LoadingState message="Loading settings..." />;
  }

  // Error state
  if (error) {
    return (
      <ErrorState title="Failed to load settings" description={error.message} />
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-admin-text">Settings</h1>
        <p className="text-admin-textLight mt-1">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <form onSubmit={handleProfileSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <Input
                label="Name"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                placeholder="Your name"
              />

              <Input
                label="Email"
                name="email"
                type="email"
                value={profileData.email}
                onChange={handleProfileChange}
                placeholder="your.email@example.com"
              />
            </div>
          </CardContent>

          <CardFooter>
            <Button
              type="submit"
              loading={updateProfile.isLoading}
              disabled={updateProfile.isLoading}
            >
              Save Profile
            </Button>
          </CardFooter>
        </Card>
      </form>

      {/* Password Settings */}
      <form onSubmit={handlePasswordSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <Input
                label="Current Password"
                name="currentPassword"
                type="password"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                error={passwordErrors.currentPassword}
                placeholder="Enter current password"
              />

              <Input
                label="New Password"
                name="newPassword"
                type="password"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                error={passwordErrors.newPassword}
                placeholder="Enter new password"
              />

              <Input
                label="Confirm New Password"
                name="confirmPassword"
                type="password"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                error={passwordErrors.confirmPassword}
                placeholder="Confirm new password"
              />
            </div>
          </CardContent>

          <CardFooter>
            <Button
              type="submit"
              loading={changePassword.isLoading}
              disabled={changePassword.isLoading}
            >
              Change Password
            </Button>
          </CardFooter>
        </Card>
      </form>

      {/* Account Information */}
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-admin-textLight">
                User ID
              </p>
              <p className="mt-1 text-admin-text font-mono">
                {authUser?.id || profile?.id || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-admin-textLight">Role</p>
              <p className="mt-1 text-admin-text">
                {authUser?.role || profile?.role || "User"}
              </p>
            </div>
            {(authUser?.createdAt || profile?.createdAt) && (
              <div>
                <p className="text-sm font-medium text-admin-textLight">
                  Member Since
                </p>
                <p className="mt-1 text-admin-text">
                  {new Date(
                    authUser?.createdAt || profile?.createdAt
                  ).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
