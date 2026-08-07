import React from 'react';
import { SettingsForm } from './components/SettingsForm';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8 text-zinc-100 font-sans selection:bg-white selection:text-zinc-950">
      <main className="flex-grow flex items-center justify-center">
        <SettingsForm />
      </main>
      <footer className="mt-12 text-center text-xs text-zinc-600">
        <p>&copy; {new Date().getFullYear()} Vedant Baghel. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
