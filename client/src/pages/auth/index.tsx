import CommonForm from "@/components/common-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signInFormControls, signUpFormControls } from "@/config";
import { AuthContext } from "@/context/auth-context";
import { GraduationCap } from "lucide-react";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";

// Add type for the tab change handler
type TabValue = "signin" | "signup";

function AuthPage() {
  const [activeTab, setActiveTab] = useState<TabValue>("signin");

  // Add null check for the context
  const authContext = useContext(AuthContext);

  // Guard against null context
  if (!authContext) {
    throw new Error("AuthPage must be used within an AuthProvider");
  }

  const {
    signInFormData,
    setSignInFormData,
    signUpFormData,
    setSignUpFormData,
    handleRegisterUser,
    handleLoginUser,
  } = authContext;

  // Create wrapper functions to handle type conversion
  /*   const handleSignInFormDataChange = (data: Record<string, any>) => {
    setSignInFormData(data as any);
  };

  const handleSignUpFormDataChange = (data: Record<string, any>) => {
    setSignUpFormData(data as any);
  };
 */

  // Create wrapper functions to handle type conversion with proper typing
  const handleSignInFormDataChange = (data: Record<string, any>) => {
    const formData = {
      userEmail: data.userEmail || "",
      password: data.password || "",
    };
    setSignInFormData(formData);
  };

  const handleSignUpFormDataChange = (data: Record<string, any>) => {
    const formData = {
      userName: data.userName || "",
      userEmail: data.userEmail || "",
      password: data.password || "",
    };
    setSignUpFormData(formData);
  };

  function handleTabChange(value: string) {
    setActiveTab(value as TabValue);
  }

  function checkIfSignInFormIsValid(): boolean {
    return (
      signInFormData &&
      signInFormData.userEmail !== "" &&
      signInFormData.password !== ""
    );
  }

  function checkIfSignUpFormIsValid(): boolean {
    return (
      signUpFormData &&
      signUpFormData.userName !== "" &&
      signUpFormData.userEmail !== "" &&
      signUpFormData.password !== ""
    );
  }

  console.log(signInFormData);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link to={"/"} className="flex items-center justify-center">
          <GraduationCap className="h-8 w-8 mr-4" />
          <span className="font-extrabold text-xl">LMS LEARN</span>
        </Link>
      </header>
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Tabs
          value={activeTab}
          defaultValue="signin"
          onValueChange={handleTabChange}
          className="w-full max-w-md"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          <TabsContent value="signin">
            <Card className="p-6 space-y-4">
              <CardHeader>
                <CardTitle>Sign in to your account</CardTitle>
                <CardDescription>
                  Enter your email and password to access your account
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <CommonForm
                  formControls={signInFormControls}
                  buttonText={"Sign In"}
                  formData={signInFormData}
                  /* setFormData={setSignInFormData} */

                  setFormData={handleSignInFormDataChange}
                  isButtonDisabled={!checkIfSignInFormIsValid()}
                  handleSubmit={handleLoginUser}
                />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="signup">
            <Card className="p-6 space-y-4">
              <CardHeader>
                <CardTitle>Create a new account</CardTitle>
                <CardDescription>
                  Enter your details to get started
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <CommonForm
                  formControls={signUpFormControls}
                  buttonText={"Sign Up"}
                  formData={signUpFormData}
                  /* setFormData={setSignUpFormData} */
                  setFormData={handleSignUpFormDataChange}
                  isButtonDisabled={!checkIfSignUpFormIsValid()}
                  handleSubmit={handleRegisterUser}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default AuthPage;
