'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { addDoc, collection } from 'firebase/firestore';
import { auth, db } from '@/src/utils/firebase';

const SignUp = () => {
  const [formStates, setFormStates] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const saveUser = await createUserWithEmailAndPassword(
        auth,
        formStates.email,
        formStates.password,
      );

      // Best-effort profile write. If Cloud Firestore isn't enabled the SDK
      // never rejects (it queues offline), so we race it against a timeout and
      // never let it block the successful signup redirect. We do NOT store the
      // password — that is unsafe and unnecessary.
      const profile = {
        uid: saveUser.user.uid,
        email: formStates.email,
        createdAt: Date.now(),
      };
      await Promise.race([
        addDoc(collection(db, 'Users'), profile).catch(() => null),
        new Promise((resolve) => setTimeout(resolve, 2500)),
      ]);

      setFormStates({ email: '', password: '' });
      router.push('/login');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      const messages: Record<string, string> = {
        'auth/email-already-in-use': 'That email is already registered. Try logging in.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/weak-password': 'Password should be at least 6 characters.',
        'auth/invalid-api-key':
          'Firebase is not configured. Add your Firebase credentials to .env.local.',
        'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
          'Firebase is not configured. Add your Firebase credentials to .env.local.',
        'auth/configuration-not-found':
          'Email/Password sign-in is not enabled in your Firebase console.',
      };
      setError(messages[code] || `Could not create account (${code || 'unknown error'}).`);
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card card-shadow rounded-4">
            <div className="card-body p-4 p-md-5">
              <h2 className="fw-bold mb-3">Create account</h2>
              <p className="text-muted mb-4">Register to get started</p>

              {error && <div className="alert alert-danger py-2">{error}</div>}

              <form onSubmit={submit}>
                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    value={formStates.email}
                    onChange={(e) => setFormStates({ ...formStates, email: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={formStates.password}
                    onChange={(e) => setFormStates({ ...formStates, password: e.target.value })}
                    required
                    minLength={6}
                  />
                </div>
                <button className="btn btn-success w-100" type="submit" disabled={loading}>
                  {loading ? 'Creating account…' : 'Sign Up'}
                </button>
              </form>

              <p className="text-center text-muted mt-4 mb-0">
                Already have an account? <Link href="/login">Log in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
