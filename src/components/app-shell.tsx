'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '@/src/utils/firebase';
import { getCookie, deleteCookie } from 'cookies-next';
import Navbar from '@/src/components/navbar/navbar';
import { publicRoutes } from '@/src/utils/routes';

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isPublic = publicRoutes.includes(pathname);

  useEffect(() => {
    // Only validate the session on protected pages. Running this on the
    // login/signup pages would sign the visitor out in a loop.
    if (isPublic) return;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const authToken = await user.getIdToken();
        const savedToken = getCookie('token');

        if (authToken !== savedToken) {
          await signOut(auth);
          deleteCookie('token');
          window.location.href = '/login';
        }
      } else {
        await signOut(auth);
        deleteCookie('token');
        window.location.href = '/login';
      }
    });

    return () => unsubscribe();
  }, [isPublic, pathname]);

  return (
    <>
      {!isPublic && <Navbar />}
      <main className={isPublic ? '' : 'py-4'}>{children}</main>
    </>
  );
};

export default AppShell;
