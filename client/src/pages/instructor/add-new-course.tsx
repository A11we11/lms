import CourseCurriculum from "@/components/instructor-view/courses/add-new-course/course-curriculum";
import CourseLanding from "@/components/instructor-view/courses/add-new-course/course-landing";
import CourseSettings from "@/components/instructor-view/courses/add-new-course/course-settings";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  courseCurriculumInitialFormData,
  courseLandingInitialFormData,
} from "@/config";
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import {
  addNewCourseService,
  fetchInstructorCourseDetailsService,
  updateCourseByIdService,
} from "@/services";
import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddNewCoursePage() {
  // Fix context undefined check
  const instructorContext = useContext(InstructorContext);
  if (!instructorContext) {
    throw new Error(
      "AddNewCoursePage must be used within an InstructorProvider"
    );
  }
  const {
    courseLandingFormData,
    courseCurriculumFormData,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
    currentEditedCourseId,
    setCurrentEditedCourseId,
  } = instructorContext;

  const authContext = useContext(AuthContext);
  if (!authContext) {
    throw new Error("AddNewCoursePage must be used within an AuthProvider");
  }
  const { auth } = authContext;
  const navigate = useNavigate();
  const params = useParams();

  console.log(params);

  function isEmpty(value: any): boolean {
    if (Array.isArray(value)) {
      return value.length === 0;
    }

    return value === "" || value === null || value === undefined;
  }

  function validateFormData(): boolean {
    // Add index signature fix
    for (const key in courseLandingFormData) {
      if (isEmpty((courseLandingFormData as any)[key])) {
        return false;
      }
    }

    let hasFreePreview = false;

    for (const item of courseCurriculumFormData) {
      if (
        isEmpty(item.title) ||
        isEmpty(item.videoUrl) ||
        isEmpty(item.public_id)
      ) {
        return false;
      }

      if (item.freePreview) {
        hasFreePreview = true; //found at least one free preview
      }
    }

    return hasFreePreview;
  }

  async function handleCreateCourse() {
    const courseFinalFormData = {
      instructorId: (auth?.user as any)?._id,
      instructorName: (auth?.user as any)?.userName,
      date: new Date(),
      ...courseLandingFormData,
      students: [],
      curriculum: courseCurriculumFormData,
      isPublised: true,

      // Convert pricing to number if needed
      pricing:
        typeof courseLandingFormData.pricing === "string"
          ? parseFloat(courseLandingFormData.pricing) || 0
          : courseLandingFormData.pricing,
    };

    const response =
      currentEditedCourseId !== null
        ? await updateCourseByIdService(
            currentEditedCourseId as string,
            courseFinalFormData
          )
        : await addNewCourseService(courseFinalFormData);

    if (response?.success) {
      setCourseLandingFormData(courseLandingInitialFormData);
      setCourseCurriculumFormData(courseCurriculumInitialFormData);
      navigate(-1);
      setCurrentEditedCourseId(null);
    }

    console.log(courseFinalFormData, "courseFinalFormData");
  }

  async function fetchCurrentCourseDetails() {
    if (!currentEditedCourseId) return;
    const response = await fetchInstructorCourseDetailsService(
      currentEditedCourseId
    );

    if (response?.success) {
      // Fix index signature issues with proper typing
      /*  const setCourseFormData = Object.keys(
        courseLandingInitialFormData
      ).reduce((acc: Record<string, any>, key: string) => {
        acc[key] =
          (response?.data as any)?.[key] ||
          (courseLandingInitialFormData as any)[key];

        return acc;
      }, {} as Record<string, any>); */

      const setCourseFormData = {
        title:
          (response?.data as any)?.title || courseLandingInitialFormData.title,
        category:
          (response?.data as any)?.category ||
          courseLandingInitialFormData.category,
        level:
          (response?.data as any)?.level || courseLandingInitialFormData.level,
        primaryLanguage:
          (response?.data as any)?.primaryLanguage ||
          courseLandingInitialFormData.primaryLanguage,
        subtitle:
          (response?.data as any)?.subtitle ||
          courseLandingInitialFormData.subtitle,
        description:
          (response?.data as any)?.description ||
          courseLandingInitialFormData.description,
        pricing:
          (response?.data as any)?.pricing ||
          courseLandingInitialFormData.pricing,
        objectives:
          (response?.data as any)?.objectives ||
          courseLandingInitialFormData.objectives,
        welcomeMessage:
          (response?.data as any)?.welcomeMessage ||
          courseLandingInitialFormData.welcomeMessage,
        image:
          (response?.data as any)?.image || courseLandingInitialFormData.image,
      };

      console.log(setCourseFormData, response?.data, "setCourseFormData");
      setCourseLandingFormData(setCourseFormData);
      setCourseCurriculumFormData(response?.data?.curriculum);
    }

    console.log(response, "response");
  }

  useEffect(() => {
    if (currentEditedCourseId !== null) fetchCurrentCourseDetails();
  }, [currentEditedCourseId]);

  useEffect(() => {
    if (params?.courseId) setCurrentEditedCourseId(params?.courseId);
  }, [params?.courseId]);

  console.log(params, currentEditedCourseId, "params");

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between">
        <h1 className="text-3xl font-extrabold mb-5">Create a new course</h1>
        <Button
          disabled={!validateFormData()}
          className="text-sm tracking-wider font-bold px-8"
          onClick={handleCreateCourse}
        >
          SUBMIT
        </Button>
      </div>
      <Card>
        <CardContent>
          <div className="container mx-auto p-4">
            <Tabs defaultValue="curriculum" className="space-y-4">
              <TabsList>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="course-landing-page">
                  Course Landing Page
                </TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="curriculum">
                <CourseCurriculum />
              </TabsContent>
              <TabsContent value="course-landing-page">
                <CourseLanding />
              </TabsContent>
              <TabsContent value="settings">
                <CourseSettings />
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default AddNewCoursePage;
