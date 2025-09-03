'use client';

import { SignUpForm } from '@/app/components/auth/SignUpForm';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-purple-900 flex flex-col">
      <header className="p-4">
        <Link href="/" className="text-white font-bold text-xl">
          VibeFinder
        </Link>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-4">
        <SignUpForm />
      </main>
      
      <footer className="p-4 text-center text-white/40 text-sm">
        &copy; {new Date().getFullYear()} VibeFinder. All rights reserved.
      </footer>
    </div>
  );
}

