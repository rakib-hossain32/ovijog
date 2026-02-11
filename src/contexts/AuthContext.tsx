'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SessionProvider, signIn as nextAuthSignIn, signOut as nextAuthSignOut, useSession } from 'next-auth/react';

interface UserProfile {
    id: string;
    email: string;
    full_name: string;
    role: 'admin' | 'reporter';
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

interface AuthContextType {
    user: any | null;
    profile: UserProfile | null;
    loading: boolean;
    signUp: (email: string, password: string, fullName: string) => Promise<void>;
    signIn: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProviderInner({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const router = useRouter();

    const loading = status === 'loading';
    const user = session?.user ?? null;

    useEffect(() => {
        if (session?.user) {
            // Mock fetching profile from session data
            setProfile({
                id: (session.user as any).id || '1',
                email: session.user.email || '',
                full_name: session.user.name || '',
                role: (session.user as any).role || 'reporter',
                is_active: true,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            });
        } else {
            setProfile(null);
        }
    }, [session]);

    const signUp = async (email: string, password: string, fullName: string) => {
        try {
            // In a real app with NextAuth, you'd call an API route to create the user in your DB
            console.log('SignUp called with:', { email, password, fullName });
            // For now, just redirect to login
            router.push('/login');
        } catch (error: any) {
            console.error('Signup error:', error);
            throw new Error(error.message || 'Failed to sign up');
        }
    };

    const signIn = async (email: string, password: string) => {
        try {
            const result = await nextAuthSignIn('credentials', {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                throw new Error(result.error);
            }

            // Redirect to homepage after successful login
            router.push('/homepage');
            router.refresh();
        } catch (error: any) {
            console.error('Sign in error:', error);
            throw new Error(error.message || 'Failed to sign in');
        }
    };

    const signOut = async () => {
        try {
            await nextAuthSignOut({ redirect: false });
            router.push('/login');
            router.refresh();
        } catch (error: any) {
            console.error('Sign out error:', error);
            throw new Error(error.message || 'Failed to sign out');
        }
    };

    return (
        <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider>
            <AuthProviderInner>
                {children}
            </AuthProviderInner>
        </SessionProvider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
