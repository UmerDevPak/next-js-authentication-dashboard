'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { onAuthStateChanged } from 'firebase/auth';
import { getDocs, collection } from 'firebase/firestore';
import { auth, db } from '@/src/utils/firebase';

const Dashboard = () => {
  const [email, setEmail] = useState<string | null>(null);
  const [userCount, setUserCount] = useState<number | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setEmail(user?.email ?? null);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const snap = await getDocs(collection(db, 'Users'));
        setUserCount(snap.size);
      } catch {
        setUserCount(0);
      }
    };
    loadStats();
  }, []);

  const stats = [
    { label: 'Registered Users', value: userCount ?? '—', tone: 'primary' },
    { label: 'Active Sessions', value: 1, tone: 'success' },
    { label: 'Open Tasks', value: 8, tone: 'warning' },
    { label: 'Messages', value: 24, tone: 'info' },
  ];

  return (
    <div className="container">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 fw-bold mb-1">Dashboard</h1>
          <p className="text-muted mb-0">
            Welcome back{email ? `, ${email}` : ''}.
          </p>
        </div>
        <Link href="/users" className="btn btn-outline-primary">
          View Users
        </Link>
      </div>

      <div className="row g-3 mb-4">
        {stats.map((stat) => (
          <div className="col-6 col-lg-3" key={stat.label}>
            <div className="card card-shadow rounded-4 h-100">
              <div className="card-body">
                <span className={`badge text-bg-${stat.tone} mb-2`}>{stat.label}</span>
                <div className="display-6 fw-bold">{stat.value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card card-shadow rounded-4 h-100">
            <div className="card-body">
              <h2 className="h5 fw-bold mb-3">Recent Activity</h2>
              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between">
                  <span>You signed in</span>
                  <span className="text-muted small">Just now</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>Profile viewed</span>
                  <span className="text-muted small">Today</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>Users list refreshed</span>
                  <span className="text-muted small">Today</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card card-shadow rounded-4 h-100">
            <div className="card-body">
              <h2 className="h5 fw-bold mb-3">Quick Actions</h2>
              <div className="d-grid gap-2">
                <Link href="/users" className="btn btn-primary">Manage Users</Link>
                <Link href="/services" className="btn btn-outline-secondary">Services</Link>
                <Link href="/contact/profile" className="btn btn-outline-secondary">Edit Profile</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
