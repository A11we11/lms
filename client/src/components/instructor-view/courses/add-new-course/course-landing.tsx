import FormControls from "@/components/common-form/form-controls";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { courseLandingPageFormControls } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { useContext } from "react";

// Define types for better type safety
interface FormControlOption {
  id: string;
  label: string;
}

interface FormControlItem {
  name: string;
  label: string;
  componentType: "input" | "select" | "textarea";
  type?: string;
  placeholder?: string;
  options?: FormControlOption[];
}

interface InstructorContextType {
  courseLandingFormData: any;
  setCourseLandingFormData: (data: any) => void;
  // Add other properties as needed
}

function CourseLanding() {
  /*  const { courseLandingFormData, setCourseLandingFormData } =
    useContext(InstructorContext); */

  const context = useContext(InstructorContext);

  // Type guard to ensure context exists
  if (!context) {
    throw new Error(
      "CourseLanding must be used within an InstructorContext provider"
    );
  }

  // Type assertion with proper error handling
  const instructorContext = context as InstructorContextType;

  // Check if required properties exist
  if (
    !instructorContext.courseLandingFormData ||
    !instructorContext.setCourseLandingFormData
  ) {
    console.error("Missing required context properties");
    return <div>Error: Missing context data</div>;
  }

  const { courseLandingFormData, setCourseLandingFormData } = instructorContext;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Course Landing Page</CardTitle>
      </CardHeader>
      <CardContent>
        <FormControls
          formControls={courseLandingPageFormControls as FormControlItem[]}
          formData={courseLandingFormData}
          setFormData={setCourseLandingFormData}
        />
      </CardContent>
    </Card>
  );
}

export default CourseLanding;
