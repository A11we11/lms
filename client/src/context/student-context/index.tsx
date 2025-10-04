import { createContext, useState, type ReactNode } from "react";

interface StudentContextType {
  studentViewCoursesList: any[]; // refine type later
  setStudentViewCoursesList: React.Dispatch<React.SetStateAction<any[]>>;

  loadingState: boolean;
  setLoadingState: React.Dispatch<React.SetStateAction<boolean>>;

  studentViewCourseDetails: any | null; // refine type later
  setStudentViewCourseDetails: React.Dispatch<React.SetStateAction<any | null>>;

  currentCourseDetailsId: string | null;
  setCurrentCourseDetailsId: React.Dispatch<
    React.SetStateAction<string | null>
  >;

  studentBoughtCoursesList: any[];
  setStudentBoughtCoursesList: React.Dispatch<React.SetStateAction<any[]>>;

  studentCurrentCourseProgress: Record<string, any>;
  setStudentCurrentCourseProgress: React.Dispatch<
    React.SetStateAction<Record<string, any>>
  >;
}

export const StudentContext = createContext<StudentContextType | undefined>(
  undefined
);

interface StudentProviderProps {
  children: ReactNode;
}

export default function StudentProvider({ children }: StudentProviderProps) {
  const [studentViewCoursesList, setStudentViewCoursesList] = useState<any[]>(
    []
  );
  const [loadingState, setLoadingState] = useState(true);
  const [studentViewCourseDetails, setStudentViewCourseDetails] = useState<
    any | null
  >(null);
  const [currentCourseDetailsId, setCurrentCourseDetailsId] = useState<
    string | null
  >(null);
  const [studentBoughtCoursesList, setStudentBoughtCoursesList] = useState<
    any[]
  >([]);
  const [studentCurrentCourseProgress, setStudentCurrentCourseProgress] =
    useState<Record<string, any>>({});

  return (
    <StudentContext.Provider
      value={{
        studentViewCoursesList,
        setStudentViewCoursesList,
        loadingState,
        setLoadingState,
        studentViewCourseDetails,
        setStudentViewCourseDetails,
        currentCourseDetailsId,
        setCurrentCourseDetailsId,
        studentBoughtCoursesList,
        setStudentBoughtCoursesList,
        studentCurrentCourseProgress,
        setStudentCurrentCourseProgress,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
