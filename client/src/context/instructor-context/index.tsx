import {
  courseCurriculumInitialFormData,
  courseLandingInitialFormData,
} from "@/config";
import { createContext, useState, type ReactNode } from "react";

interface InstructorContextType {
  courseLandingFormData: typeof courseLandingInitialFormData;
  setCourseLandingFormData: React.Dispatch<
    React.SetStateAction<typeof courseLandingInitialFormData>
  >;

  courseCurriculumFormData: typeof courseCurriculumInitialFormData;
  setCourseCurriculumFormData: React.Dispatch<
    React.SetStateAction<typeof courseCurriculumInitialFormData>
  >;

  mediaUploadProgress: boolean;
  setMediaUploadProgress: React.Dispatch<React.SetStateAction<boolean>>;

  mediaUploadProgressPercentage: number;
  setMediaUploadProgressPercentage: React.Dispatch<
    React.SetStateAction<number>
  >;

  instructorCoursesList: any[]; // you can replace `any` with a Course type later
  setInstructorCoursesList: React.Dispatch<React.SetStateAction<any[]>>;

  currentEditedCourseId: string | null;
  setCurrentEditedCourseId: React.Dispatch<React.SetStateAction<string | null>>;
}

export const InstructorContext = createContext<
  InstructorContextType | undefined
>(undefined);

interface InstructorProviderProps {
  children: ReactNode;
}

export default function InstructorProvider({
  children,
}: InstructorProviderProps) {
  const [courseLandingFormData, setCourseLandingFormData] = useState(
    courseLandingInitialFormData
  );
  const [courseCurriculumFormData, setCourseCurriculumFormData] = useState(
    courseCurriculumInitialFormData
  );
  const [mediaUploadProgress, setMediaUploadProgress] = useState(false);
  const [mediaUploadProgressPercentage, setMediaUploadProgressPercentage] =
    useState(0);
  const [instructorCoursesList, setInstructorCoursesList] = useState<any[]>([]);
  const [currentEditedCourseId, setCurrentEditedCourseId] = useState<
    string | null
  >(null);

  return (
    <InstructorContext.Provider
      value={{
        courseLandingFormData,
        setCourseLandingFormData,
        courseCurriculumFormData,
        setCourseCurriculumFormData,
        mediaUploadProgress,
        setMediaUploadProgress,
        mediaUploadProgressPercentage,
        setMediaUploadProgressPercentage,
        instructorCoursesList,
        setInstructorCoursesList,
        currentEditedCourseId,
        setCurrentEditedCourseId,
      }}
    >
      {children}
    </InstructorContext.Provider>
  );
}
