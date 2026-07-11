'use client';

import React from 'react';
import Link from 'next/link';

const HomeScreen = () => {
  return (
    <div className="container">
      <div className="p-5 mb-4 bg-white rounded-4 card-shadow">
        <div className="py-3">
          <h1 className="display-5 fw-bold">Welcome to Next.js</h1>
          <p className="col-md-8 fs-5 text-muted">
            You&apos;re signed in. Head to your dashboard to see an overview of your account,
            recent activity, and quick actions.
          </p>
          <Link href="/dashboard" className="btn btn-primary btn-lg">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
