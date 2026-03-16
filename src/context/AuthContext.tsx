import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { type RecordModel } from "pocketbase";
import pb from "../lib/pocketbase";

interface AuthUser {
  id: string;
  email: string;
  name: string;
  rolle?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, rolle: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

function toAuthUser(record: RecordModel): AuthUser {
  return {
    id: record.id,
    email: record.email as string,
    name: record.name as string ?? "",
    rolle: record.rolle as string ?? "",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const syncUser = useCallback(() => {
    if (pb.authStore.isValid && pb.authStore.record) {
      setUser(toAuthUser(pb.authStore.record));
    } else {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    syncUser();
    setLoading(false);

    const unsubscribe = pb.authStore.onChange(() => {
      syncUser();
    });

    return () => { unsubscribe(); };
  }, [syncUser]);

  async function login(email: string, password: string) {
    await pb.collection("users").authWithPassword(email, password);
    syncUser();
  }

  async function register(email: string, password: string, name: string, rolle: string) {
    await pb.collection("users").create({
      email,
      password,
      passwordConfirm: password,
      name,
      rolle,
    });
    await pb.collection("users").authWithPassword(email, password);
    syncUser();
  }

  async function logout() {
    pb.authStore.clear();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
