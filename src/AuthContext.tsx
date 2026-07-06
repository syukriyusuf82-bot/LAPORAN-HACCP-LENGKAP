import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from './firebase';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  profesi: string;
  sppg: string;
  wa: string;
  role: 'ADMIN' | 'USER';
  status: 'PENDING' | 'AKTIF' | 'NONAKTIF';
  expiresAt: string;
  lastLogin: string;
}

interface AuthContextType {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Listen to profile changes
        const unsubProfile = onSnapshot(doc(db, 'users', firebaseUser.uid), async (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data() as UserProfile;
            
            if (firebaseUser.email?.toLowerCase() === 'syukriyusuf82@gmail.com' && (data.role !== 'ADMIN' || data.status !== 'AKTIF')) {
              try {
                await updateDoc(doc(db, 'users', firebaseUser.uid), {
                  role: 'ADMIN',
                  status: 'AKTIF'
                });
              } catch (e) {
                console.error('Failed to auto-elevate admin:', e);
              }
            }
            
            setProfile(data);
          } else {
            setProfile(null);
          }
          setLoading(false);
        });
        
        // Update last login
        updateDoc(doc(db, 'users', firebaseUser.uid), {
          lastLogin: new Date().toISOString()
        }).catch(() => {}); // ignore error if doc doesn't exist yet

        return () => unsubProfile();
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  const updateProfileData = async (data: Partial<UserProfile>) => {
    if (!user) return;
    const docRef = doc(db, 'users', user.uid);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      await updateDoc(docRef, data);
    } else {
      await setDoc(docRef, {
        uid: user.uid,
        email: user.email,
        name: user.displayName || '',
        profesi: '',
        sppg: '',
        wa: '',
        role: user.email?.toLowerCase() === 'syukriyusuf82@gmail.com' ? 'ADMIN' : 'USER',
        status: user.email?.toLowerCase() === 'syukriyusuf82@gmail.com' ? 'AKTIF' : 'PENDING',
        expiresAt: '2035-12-31',
        lastLogin: new Date().toISOString(),
        ...data
      });
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signInWithGoogle, logout, updateProfile: updateProfileData }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
