import MediaProgressbar from "@/components/media-progress-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InstructorContext } from "@/context/instructor-context";
import { mediaUploadService } from "@/services";
import { useContext, type ChangeEvent } from "react";

// Define the complete context type that includes all needed properties
interface InstructorContextType {
  courseLandingFormData: any;
  setCourseLandingFormData: (data: any) => void;
  mediaUploadProgress: boolean;
  setMediaUploadProgress: (progress: boolean) => void;
  mediaUploadProgressPercentage: number;
  setMediaUploadProgressPercentage: (percentage: number) => void;
  // Add other properties as needed
}

function CourseSettings() {
  const context = useContext(InstructorContext);

  // Handle undefined context with proper error handling
  if (!context) {
    throw new Error(
      "CourseSettings must be used within an InstructorContext provider"
    );
  }

  // Type assertion with the complete interface
  const {
    courseLandingFormData,
    setCourseLandingFormData,
    mediaUploadProgress,
    setMediaUploadProgress,
    mediaUploadProgressPercentage,
    setMediaUploadProgressPercentage,
  } = context as InstructorContextType;

  // Add proper typing for the event parameter
  async function handleImageUploadChange(
    event: ChangeEvent<HTMLInputElement>
  ): Promise<void> {
    const selectedImage = event.target.files?.[0];

    if (selectedImage) {
      const imageFormData = new FormData();
      imageFormData.append("file", selectedImage);

      try {
        setMediaUploadProgress(true);
        const response = await mediaUploadService(
          imageFormData,
          setMediaUploadProgressPercentage
        );
        if (response.success) {
          setCourseLandingFormData({
            ...courseLandingFormData,
            image: response.data.url,
          });
          setMediaUploadProgress(false);
        }
      } catch (e) {
        console.log(e);
      }
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Course Settings</CardTitle>
      </CardHeader>
      <div className="p-4">
        {mediaUploadProgress ? (
          <MediaProgressbar
            isMediaUploading={mediaUploadProgress}
            progress={mediaUploadProgressPercentage}
          />
        ) : null}
      </div>
      <CardContent>
        {courseLandingFormData?.image ? (
          <img src={courseLandingFormData.image} alt="course landing image" />
        ) : (
          <div className="flex flex-col gap-3">
            <Label>Upload Course Image</Label>
            <Input
              onChange={handleImageUploadChange}
              type="file"
              accept="image/*"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default CourseSettings;
