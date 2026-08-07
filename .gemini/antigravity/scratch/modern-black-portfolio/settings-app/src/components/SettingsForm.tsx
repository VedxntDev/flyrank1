import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Shield, Palette, Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react';

// Zod Validation Schema
const settingsSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, { message: 'Full name is required' })
    .min(2, { message: 'Name must be at least 2 characters' }),
  email: z
    .string()
    .trim()
    .min(1, { message: 'Email is required' })
    .email({ message: 'Please enter a valid email address' }),
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters long' }),
  confirmPassword: z
    .string()
    .min(1, { message: 'Please confirm your password' }),
  theme: z.enum(['light', 'dark', 'system'], {
    errorMap: () => ({ message: 'Please select a theme preference' }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const SettingsForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccessfullySaved, setIsSuccessfullySaved] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      theme: 'dark',
    },
    // React Hook Form focuses the first error automatically by default.
    shouldFocusError: true,
  });

  const selectedTheme = watch('theme');

  const onSubmit = async (data: SettingsFormValues) => {
    // Simulate API request
    setIsSuccessfullySaved(false);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Successfully submitted settings:', data);
    setIsSuccessfullySaved(true);
    // Hide success toast after 4 seconds
    setTimeout(() => setIsSuccessfullySaved(false), 4000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Success Notification */}
      {isSuccessfullySaved && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-4 bg-zinc-900 border border-emerald-500/30 text-emerald-400 rounded-xl shadow-2xl shadow-emerald-950/20 animate-in fade-in slide-in-from-top-4 duration-300"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <p className="font-semibold text-sm">Settings updated</p>
            <p className="text-xs text-emerald-400/70">Your changes have been saved successfully.</p>
          </div>
        </div>
      )}

      <header className="mb-8">
        <h1 className="font-display text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          Account Settings
        </h1>
        <p className="mt-2 text-zinc-400 text-sm md:text-base">
          Update your profile information, manage security credentials, and customize your theme.
        </p>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Navigation / Info Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-zinc-900/50 backdrop-blur-md border border-zinc-800/80 rounded-2xl space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-white/10 to-white/5 border border-zinc-700/50 flex items-center justify-center text-white font-display font-semibold text-lg">
                VB
              </div>
              <div>
                <h2 className="font-semibold text-zinc-200">Settings Manager</h2>
                <p className="text-xs text-zinc-500">System Preferences</p>
              </div>
            </div>
            
            <hr className="border-zinc-800/80" />

            <nav className="space-y-1" aria-label="Settings sections">
              <a
                href="#personal-info"
                className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-zinc-400 rounded-lg hover:text-zinc-200 hover:bg-zinc-800/30 transition-colors"
              >
                <User className="w-4 h-4" />
                Personal Info
              </a>
              <a
                href="#security"
                className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-zinc-400 rounded-lg hover:text-zinc-200 hover:bg-zinc-800/30 transition-colors"
              >
                <Shield className="w-4 h-4" />
                Login & Security
              </a>
              <a
                href="#appearance"
                className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-zinc-400 rounded-lg hover:text-zinc-200 hover:bg-zinc-800/30 transition-colors"
              >
                <Palette className="w-4 h-4" />
                Appearance
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Form Fields Pane */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Personal Info */}
          <section
            id="personal-info"
            className="p-6 md:p-8 bg-zinc-900/30 backdrop-blur-md border border-zinc-800/60 rounded-2xl space-y-6"
            aria-labelledby="personal-info-title"
          >
            <div className="flex items-center gap-3 mb-2">
              <User className="w-5 h-5 text-zinc-400" />
              <h2 id="personal-info-title" className="font-display text-xl font-bold text-zinc-100">
                Personal Information
              </h2>
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-zinc-300"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                aria-invalid={errors.fullName ? 'true' : 'false'}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                className={`w-full px-4 py-3 bg-zinc-950 border rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all ${
                  errors.fullName ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/10' : 'border-zinc-800 focus:border-zinc-700'
                }`}
                placeholder="e.g. John Doe"
                {...register('fullName')}
              />
              {errors.fullName && (
                <p id="fullName-error" className="text-sm text-red-400 font-medium" role="alert">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-zinc-300"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`w-full px-4 py-3 bg-zinc-950 border rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all ${
                  errors.email ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/10' : 'border-zinc-800 focus:border-zinc-700'
                }`}
                placeholder="e.g. john@example.com"
                {...register('email')}
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-red-400 font-medium" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>
          </section>

          {/* Section 2: Security */}
          <section
            id="security"
            className="p-6 md:p-8 bg-zinc-900/30 backdrop-blur-md border border-zinc-800/60 rounded-2xl space-y-6"
            aria-labelledby="security-title"
          >
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-zinc-400" />
              <h2 id="security-title" className="font-display text-xl font-bold text-zinc-100">
                Security Settings
              </h2>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-zinc-300"
              >
                New Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  aria-invalid={errors.password ? 'true' : 'false'}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                  className={`w-full pl-4 pr-12 py-3 bg-zinc-950 border rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all ${
                    errors.password ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/10' : 'border-zinc-800 focus:border-zinc-700'
                  }`}
                  placeholder="Minimum 8 characters"
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password text' : 'Show password text'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-zinc-300 focus:outline-none focus:text-zinc-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="text-sm text-red-400 font-medium" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-zinc-300"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  aria-invalid={errors.confirmPassword ? 'true' : 'false'}
                  aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
                  className={`w-full pl-4 pr-12 py-3 bg-zinc-950 border rounded-xl text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all ${
                    errors.confirmPassword ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/10' : 'border-zinc-800 focus:border-zinc-700'
                  }`}
                  placeholder="Re-enter password"
                  {...register('confirmPassword')}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password verification' : 'Show password verification'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-zinc-300 focus:outline-none focus:text-zinc-300 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p id="confirmPassword-error" className="text-sm text-red-400 font-medium" role="alert">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </section>

          {/* Section 3: Appearance */}
          <section
            id="appearance"
            className="p-6 md:p-8 bg-zinc-900/30 backdrop-blur-md border border-zinc-800/60 rounded-2xl space-y-6"
            aria-labelledby="appearance-title"
          >
            <div className="flex items-center gap-3">
              <Palette className="w-5 h-5 text-zinc-400" />
              <h2 id="appearance-title" className="font-display text-xl font-bold text-zinc-100">
                Appearance Preferences
              </h2>
            </div>

            <div className="space-y-4">
              <span id="theme-group-label" className="block text-sm font-medium text-zinc-300">
                Theme Selector
              </span>
              
              <div
                role="radiogroup"
                aria-labelledby="theme-group-label"
                aria-invalid={errors.theme ? 'true' : 'false'}
                aria-describedby={errors.theme ? 'theme-error' : undefined}
                className="grid grid-cols-3 gap-4"
              >
                {/* Light Theme Option */}
                <label
                  className={`relative flex flex-col items-center gap-3 p-4 border rounded-xl cursor-pointer hover:bg-zinc-800/30 transition-all ${
                    selectedTheme === 'light'
                      ? 'border-white bg-white/5 shadow-lg shadow-white/5 text-white'
                      : 'border-zinc-800 text-zinc-400'
                  } has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white`}
                >
                  <input
                    type="radio"
                    value="light"
                    className="sr-only"
                    {...register('theme')}
                  />
                  <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                  <span className="text-xs font-semibold">Light</span>
                </label>

                {/* Dark Theme Option */}
                <label
                  className={`relative flex flex-col items-center gap-3 p-4 border rounded-xl cursor-pointer hover:bg-zinc-800/30 transition-all ${
                    selectedTheme === 'dark'
                      ? 'border-white bg-white/5 shadow-lg shadow-white/5 text-white'
                      : 'border-zinc-800 text-zinc-400'
                  } has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white`}
                >
                  <input
                    type="radio"
                    value="dark"
                    className="sr-only"
                    {...register('theme')}
                  />
                  <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                  <span className="text-xs font-semibold">Dark</span>
                </label>

                {/* System Theme Option */}
                <label
                  className={`relative flex flex-col items-center gap-3 p-4 border rounded-xl cursor-pointer hover:bg-zinc-800/30 transition-all ${
                    selectedTheme === 'system'
                      ? 'border-white bg-white/5 shadow-lg shadow-white/5 text-white'
                      : 'border-zinc-800 text-zinc-400'
                  } has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white`}
                >
                  <input
                    type="radio"
                    value="system"
                    className="sr-only"
                    {...register('theme')}
                  />
                  <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                  <span className="text-xs font-semibold">System</span>
                </label>
              </div>

              {errors.theme && (
                <p id="theme-error" className="text-sm text-red-400 font-medium" role="alert">
                  {errors.theme.message}
                </p>
              )}
            </div>
          </section>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-4 pt-4">
            <button
              type="button"
              disabled={isSubmitting}
              className="px-5 py-3 text-sm font-medium text-zinc-400 hover:text-zinc-200 focus:outline-none focus:underline disabled:opacity-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="relative flex items-center justify-center gap-2 px-6 py-3 bg-white text-zinc-950 font-semibold text-sm rounded-xl hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-950 focus:ring-white disabled:opacity-50 transition-all cursor-pointer shadow-lg shadow-white/5 active:scale-98"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
