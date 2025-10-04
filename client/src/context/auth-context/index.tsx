import { Skeleton } from "@/components/ui/skeleton";
import { initialSignInFormData, initialSignUpFormData } from "@/config";
import { checkAuthService, loginService, registerService } from "@/services";
import { createContext, useEffect, useState, type ReactNode } from "react";

// Type definitions
interface User {
  id: string;
  email: string;
  name: string;
  // Add other user properties as needed
}

interface SignInFormData {
  userEmail: string;
  password: string;
}

interface SignUpFormData {
  userName: string;
  userEmail: string;
  password: string;
  // Add other signup fields as needed
}

interface AuthState {
  authenticate: boolean;
  user: User | null;
}

interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
}

interface AuthContextType {
  signInFormData: SignInFormData;
  setSignInFormData: React.Dispatch<React.SetStateAction<SignInFormData>>;
  signUpFormData: SignUpFormData;
  setSignUpFormData: React.Dispatch<React.SetStateAction<SignUpFormData>>;
  handleRegisterUser: (
    event: React.FormEvent<HTMLFormElement>
  ) => Promise<void>;
  handleLoginUser: (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  auth: AuthState;
  resetCredentials: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

interface LoginResponse {
  accessToken: string;
  user: User;
}

interface CheckAuthResponse {
  user: User;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: AuthProviderProps) {
  const [signInFormData, setSignInFormData] = useState(initialSignInFormData);
  const [signUpFormData, setSignUpFormData] = useState(initialSignUpFormData);
  const [auth, setAuth] = useState<AuthState>({
    authenticate: false,
    user: null,
  });

  const [loading, setLoading] = useState<boolean>(true);

  async function handleRegisterUser(
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();
    try {
      const data: ApiResponse = await registerService(signUpFormData);
      // Handle registration response
      if (data.success) {
        // You might want to automatically log in the user or show a success message
        console.log("Registration successful:", data.message);
      } else {
        console.log("Registration failed:", data.message);
      }
    } catch (error) {
      console.log("Registration error:", error);
    }
  }

  async function handleLoginUser(
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();
    try {
      const data: ApiResponse<LoginResponse> = await loginService(
        signInFormData
      );
      console.log(data, "datadatadatadatadata");

      if (data.success && data.data) {
        sessionStorage.setItem(
          "accessToken",
          JSON.stringify(data.data.accessToken)
        );
        setAuth({
          authenticate: true,
          user: data.data.user,
        });
      } else {
        setAuth({
          authenticate: false,
          user: null,
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      setAuth({
        authenticate: false,
        user: null,
      });
    }
  }

  //check auth user

  async function checkAuthUser(): Promise<void> {
    try {
      const data: ApiResponse<CheckAuthResponse> = await checkAuthService();
      if (data.success && data.data) {
        setAuth({
          authenticate: true,
          user: data.data.user,
        });
      } else {
        setAuth({
          authenticate: false,
          user: null,
        });
      }
    } catch (error: any) {
      console.log(error);
      if (!error?.response?.data?.success) {
        setAuth({
          authenticate: false,
          user: null,
        });
      }
    } finally {
      setLoading(false);
    }
  }

  function resetCredentials(): void {
    setAuth({
      authenticate: false,
      user: null,
    });
  }

  useEffect(() => {
    checkAuthUser();
  }, []);

  console.log(auth, "gf");

  return (
    <AuthContext.Provider
      value={{
        signInFormData,
        setSignInFormData,
        signUpFormData,
        setSignUpFormData,
        handleRegisterUser,
        handleLoginUser,
        auth,
        resetCredentials,
      }}
    >
      {loading ? <Skeleton /> : children}
    </AuthContext.Provider>
  );
}
