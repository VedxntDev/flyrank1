import React, { useState } from 'react';
import { useForm } from '../hooks/useForm';
import { User, Shield, Sliders, Check, AlertCircle, Loader, RefreshCw } from 'lucide-react';

const initialValues = {
  // Profile
  fullName: 'Vedant Baghel',
  email: 'vedant@example.com',
  bio: 'Creative developer specializing in modern, high-performance web experiences.',
  
  // Security
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
  
  // Preferences
  theme: 'dark',
  emailNotifications: true,
  smsNotifications: false,
  marketingEmails: false,
};

const validate = (values) => {
  const errors = {};

  // Profile validation
  if (!values.fullName || values.fullName.trim().length < 3) {
    errors.fullName = 'Full Name must be at least 3 characters.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email) {
    errors.email = 'Email is required.';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.bio && values.bio.length > 200) {
    errors.bio = 'Bio cannot exceed 200 characters.';
  }

  // Security validation (only validate if user is trying to change password)
  if (values.currentPassword || values.newPassword || values.confirmPassword) {
    if (!values.currentPassword) {
      errors.currentPassword = 'Current password is required to set a new password.';
    }

    if (!values.newPassword) {
      errors.newPassword = 'New password is required.';
    } else {
      if (values.newPassword.length < 8) {
        errors.newPassword = 'Password must be at least 8 characters long.';
      }
      if (!/[A-Z]/.test(values.newPassword)) {
        errors.newPassword = errors.newPassword || '';
        errors.newPassword += ' Must contain at least one uppercase letter.';
      }
      if (!/[a-z]/.test(values.newPassword)) {
        errors.newPassword = errors.newPassword || '';
        errors.newPassword += ' Must contain at least one lowercase letter.';
      }
      if (!/[0-9]/.test(values.newPassword)) {
        errors.newPassword = errors.newPassword || '';
        errors.newPassword += ' Must contain at least one number.';
      }
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(values.newPassword)) {
        errors.newPassword = errors.newPassword || '';
        errors.newPassword += ' Must contain at least one special character.';
      }
    }

    if (values.newPassword !== values.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.';
    }
  }

  // Preferences validation
  if (!values.theme) {
    errors.theme = 'Please select a preferred theme.';
  }

  return errors;
};

export const SettingsForm = () => {
  const [activeTab, setActiveTab] = useState('profile');
  
  const {
    values,
    errors,
    touched,
    isSubmitting,
    submitSuccess,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setSubmitSuccess
  } = useForm(initialValues, validate);

  const handleSave = (formValues) => {
    console.log('Form submitted successfully:', formValues);
    // You can handle saving state to server here.
  };

  const tabs = [
    { id: 'profile', label: 'Profile Settings', icon: User },
    { id: 'security', label: 'Login & Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Sliders },
  ];

  const getTabErrorsCount = (tabId) => {
    let count = 0;
    if (tabId === 'profile') {
      if (errors.fullName && touched.fullName) count++;
      if (errors.email && touched.email) count++;
      if (errors.bio && touched.bio) count++;
    } else if (tabId === 'security') {
      if (errors.currentPassword && touched.currentPassword) count++;
      if (errors.newPassword && touched.newPassword) count++;
      if (errors.confirmPassword && touched.confirmPassword) count++;
    } else if (tabId === 'preferences') {
      if (errors.theme && touched.theme) count++;
    }
    return count;
  };

  return (
    <div className="settings-container">
      <header className="settings-header">
        <h1 className="settings-title">Account Settings</h1>
        <p className="settings-subtitle">Manage your profile, update security preferences, and configure notifications.</p>
      </header>

      <div className="settings-card">
        {/* Navigation Sidebar */}
        <aside className="settings-sidebar">
          <nav className="settings-nav">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const errCount = getTabErrorsCount(tab.id);
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSubmitSuccess(false);
                  }}
                >
                  <Icon size={18} className="nav-icon" />
                  <span className="nav-label">{tab.label}</span>
                  {errCount > 0 && (
                    <span className="error-badge">{errCount}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Form Container */}
        <form className="settings-form" onSubmit={(e) => handleSubmit(e, handleSave)}>
          {submitSuccess && (
            <div className="alert alert-success">
              <Check size={20} className="alert-icon" />
              <div className="alert-content">
                <h4 className="alert-title">Changes Saved!</h4>
                <p className="alert-message">Your account settings have been successfully updated.</p>
              </div>
            </div>
          )}

          {Object.keys(errors).some(k => touched[k]) && (
            <div className="alert alert-error">
              <AlertCircle size={20} className="alert-icon" />
              <div className="alert-content">
                <h4 className="alert-title">Validation Error</h4>
                <p className="alert-message">Please correct the errors in your form before submitting.</p>
              </div>
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="tab-pane">
              <h2 className="pane-title">Profile Information</h2>
              <p className="pane-description">Update your public profile details and contact email address.</p>
              
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={values.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.fullName && touched.fullName ? 'is-invalid' : touched.fullName ? 'is-valid' : ''}`}
                  placeholder="John Doe"
                />
                {errors.fullName && touched.fullName && (
                  <span className="field-error">{errors.fullName}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.email && touched.email ? 'is-invalid' : touched.email ? 'is-valid' : ''}`}
                  placeholder="john@example.com"
                />
                {errors.email && touched.email && (
                  <span className="field-error">{errors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="bio" className="form-label">Bio</label>
                <textarea
                  id="bio"
                  name="bio"
                  value={values.bio}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={4}
                  className={`form-input form-textarea ${errors.bio && touched.bio ? 'is-invalid' : touched.bio ? 'is-valid' : ''}`}
                  placeholder="Write a short bio about yourself..."
                />
                <div className="textarea-footer">
                  {errors.bio && touched.bio ? (
                    <span className="field-error">{errors.bio}</span>
                  ) : (
                    <span></span>
                  )}
                  <span className="char-counter">{(values.bio || '').length}/200</span>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="tab-pane">
              <h2 className="pane-title">Password & Security</h2>
              <p className="pane-description">To change your password, provide your current password followed by the new one.</p>

              <div className="form-group">
                <label htmlFor="currentPassword" className="form-label">Current Password</label>
                <input
                  type="password"
                  id="currentPassword"
                  name="currentPassword"
                  value={values.currentPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.currentPassword && touched.currentPassword ? 'is-invalid' : ''}`}
                  placeholder="••••••••"
                />
                {errors.currentPassword && touched.currentPassword && (
                  <span className="field-error">{errors.currentPassword}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="newPassword" className="form-label">New Password</label>
                <input
                  type="password"
                  id="newPassword"
                  name="newPassword"
                  value={values.newPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.newPassword && touched.newPassword ? 'is-invalid' : ''}`}
                  placeholder="••••••••"
                />
                {errors.newPassword && touched.newPassword && (
                  <span className="field-error">{errors.newPassword}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">Confirm New Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.confirmPassword && touched.confirmPassword ? 'is-invalid' : ''}`}
                  placeholder="••••••••"
                />
                {errors.confirmPassword && touched.confirmPassword && (
                  <span className="field-error">{errors.confirmPassword}</span>
                )}
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="tab-pane">
              <h2 className="pane-title">System Preferences</h2>
              <p className="pane-description">Tailor your app layout theme and default email notifications.</p>

              <div className="form-group">
                <label className="form-label">Color Theme</label>
                <div className="theme-selector">
                  <label className={`theme-option ${values.theme === 'dark' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="theme"
                      value="dark"
                      checked={values.theme === 'dark'}
                      onChange={handleChange}
                    />
                    <div className="theme-preview dark-preview">
                      <div className="preview-dot"></div>
                    </div>
                    <span>Dark Mode</span>
                  </label>
                  <label className={`theme-option ${values.theme === 'light' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="theme"
                      value="light"
                      checked={values.theme === 'light'}
                      onChange={handleChange}
                    />
                    <div className="theme-preview light-preview">
                      <div className="preview-dot"></div>
                    </div>
                    <span>Light Mode</span>
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Notifications</label>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="emailNotifications"
                      checked={values.emailNotifications}
                      onChange={handleChange}
                      className="form-checkbox"
                    />
                    <span className="checkbox-custom"></span>
                    <div className="checkbox-text">
                      <span className="checkbox-title">Account Activity</span>
                      <span className="checkbox-desc">Receive security alerts and login confirmations.</span>
                    </div>
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="smsNotifications"
                      checked={values.smsNotifications}
                      onChange={handleChange}
                      className="form-checkbox"
                    />
                    <span className="checkbox-custom"></span>
                    <div className="checkbox-text">
                      <span className="checkbox-title">SMS Reminders</span>
                      <span className="checkbox-desc">Get critical notification updates directly on your phone.</span>
                    </div>
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="marketingEmails"
                      checked={values.marketingEmails}
                      onChange={handleChange}
                      className="form-checkbox"
                    />
                    <span className="checkbox-custom"></span>
                    <div className="checkbox-text">
                      <span className="checkbox-title">Marketing & Newsletter</span>
                      <span className="checkbox-desc">Weekly digests of new products, tools, and releases.</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <footer className="form-actions">
            <button
              type="button"
              className="btn-reset"
              onClick={resetForm}
              disabled={isSubmitting}
            >
              <RefreshCw size={14} className="btn-icon" />
              Reset Settings
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader size={16} className="btn-icon spinning" />
                  Saving Changes...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};
