'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { auth } from '@/src/utils/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { setCookie } from 'cookies-next';

const LogIn = () => {
  const [formStates, setFormStates] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, formStates.email, formStates.password);
      const tokenVal = await res.user.getIdToken();
      setCookie('token', tokenVal, { maxAge: 60 * 60 * 3 });
      window.location.href = '/dashboard';
    } catch {
      setError('Invalid email or password. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card card-shadow rounded-4">
            <div className="card-body p-4 p-md-5">
              <h2 className="fw-bold mb-3">Welcome back</h2>
              <p className="text-muted mb-4">Sign in to continue</p>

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
                  />
                </div>
                <button className="btn btn-primary w-100" type="submit" disabled={loading}>
                  {loading ? 'Signing in…' : 'Login'}
                </button>
              </form>

              <p className="text-center text-muted mt-4 mb-0">
                Don&apos;t have an account? <Link href="/signup">Sign up</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
