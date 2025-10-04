import axiosInstance from "@/api/axiosInstance";

// Type definitions for API responses
interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
}

// Auth types
interface RegisterFormData {
  userName: string;
  userEmail: string;
  password: string;
}

interface LoginFormData {
  userEmail: string;
  password: string;
}

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthResponse {
  accessToken: string;
  user: User;
}

// Course types
interface CourseFormData {
  title: string;
  category: string;
  level: string;
  primaryLanguage: string;
  subtitle: string;
  description: string;
  pricing: number;
  objectives: string;
  welcomeMessage: string;
  image?: string;
  curriculum?: any[];
}

interface Course {
  _id: string;
  title: string;
  category: string;
  level: string;
  primaryLanguage: string;
  subtitle: string;
  description: string;
  pricing: number;
  objectives: string;
  welcomeMessage: string;
  image: string;
  curriculum: any[];
  students: any[];
  instructorId: string;
  instructorName: string;
  date: string;
  isPublished: boolean;
}

// OLD - REMOVE THIS Media types
/* interface MediaUploadResponse {
  success: boolean;
  data: {
    url: string;
    public_id: string;
  };
} */

// NEW - ADD THIS INSTEAD:
interface MediaUploadData {
  url: string;
  public_id: string;
}

// Payment types
interface PaymentFormData {
  userId: string;
  userName: string;
  userEmail: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  orderDate: string;
  paymentId: string;
  payerId: string;
  instructorId: string;
  instructorName: string;
  courseImage: string;
  courseTitle: string;
  courseId: string;
  coursePricing: string;
}

interface PurchaseInfo {
  purchaseInfo: boolean;
}

// Progress types
interface CourseProgress {
  userId: string;
  courseId: string;
  completed: boolean;
  completionDate?: string;
  lecturesProgress: {
    lectureId: string;
    viewed: boolean;
    dateViewed?: string;
  }[];
}

// Progress callback type
type ProgressCallback = (percentCompleted: number) => void;

// Auth services
export async function registerService(
  formData: RegisterFormData
): Promise<ApiResponse> {
  const { data } = await axiosInstance.post("/auth/register", {
    ...formData,
    role: "user",
  });

  return data as ApiResponse;
}

export async function loginService(
  formData: LoginFormData
): Promise<ApiResponse<AuthResponse>> {
  const { data } = await axiosInstance.post("/auth/login", formData);

  return data as ApiResponse<AuthResponse>;
}

export async function checkAuthService(): Promise<ApiResponse<{ user: User }>> {
  const { data } = await axiosInstance.get("/auth/check-auth");

  return data as ApiResponse<{ user: User }>;
}

// Media services
export async function mediaUploadService(
  formData: FormData,
  onProgressCallback: ProgressCallback
): Promise<ApiResponse<MediaUploadData>> {
  const { data } = await axiosInstance.post("/media/upload", formData, {
    onUploadProgress: (progressEvent: ProgressEvent) => {
      if (progressEvent.total) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgressCallback(percentCompleted);
      }
    },
  } as any);

  return data as ApiResponse<MediaUploadData>;
}

export async function mediaDeleteService(id: string): Promise<ApiResponse> {
  const { data } = await axiosInstance.delete(`/media/delete/${id}`);

  return data as ApiResponse;
}

export async function mediaBulkUploadService(
  formData: FormData,
  onProgressCallback: ProgressCallback
): Promise<ApiResponse<MediaUploadData[]>> {
  const { data } = await axiosInstance.post("/media/bulk-upload", formData, {
    onUploadProgress: (progressEvent: ProgressEvent) => {
      if (progressEvent.total) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgressCallback(percentCompleted);
      }
    },
  } as any);

  return data as ApiResponse<MediaUploadData[]>;
}

// Instructor course services
export async function fetchInstructorCourseListService(): Promise<
  ApiResponse<Course[]>
> {
  const { data } = await axiosInstance.get(`/instructor/course/get`);

  return data as ApiResponse<Course[]>;
}

export async function addNewCourseService(
  formData: CourseFormData
): Promise<ApiResponse<Course>> {
  const { data } = await axiosInstance.post(`/instructor/course/add`, formData);

  return data as ApiResponse<Course>;
}

export async function fetchInstructorCourseDetailsService(
  id: string
): Promise<ApiResponse<Course>> {
  const { data } = await axiosInstance.get(
    `/instructor/course/get/details/${id}`
  );

  return data as ApiResponse<Course>;
}

export async function updateCourseByIdService(
  id: string,
  formData: CourseFormData
): Promise<ApiResponse<Course>> {
  const { data } = await axiosInstance.put(
    `/instructor/course/update/${id}`,
    formData
  );

  return data as ApiResponse<Course>;
}

// Student course services
export async function fetchStudentViewCourseListService(
  query: string
): Promise<ApiResponse<Course[]>> {
  const { data } = await axiosInstance.get(`/student/course/get?${query}`);

  return data as ApiResponse<Course[]>;
}

export async function fetchStudentViewCourseDetailsService(
  courseId: string
): Promise<ApiResponse<Course>> {
  const { data } = await axiosInstance.get(
    `/student/course/get/details/${courseId}`
  );

  return data as ApiResponse<Course>;
}

export async function checkCoursePurchaseInfoService(
  courseId: string,
  studentId: string
): Promise<ApiResponse<PurchaseInfo>> {
  const { data } = await axiosInstance.get(
    `/student/course/purchase-info/${courseId}/${studentId}`
  );

  return data as ApiResponse<PurchaseInfo>;
}

// Payment services
export async function createPaymentService(
  formData: PaymentFormData
): Promise<ApiResponse> {
  const { data } = await axiosInstance.post(`/student/order/create`, formData);

  return data as ApiResponse;
}

export async function captureAndFinalizePaymentService(
  paymentId: string,
  payerId: string,
  orderId: string
): Promise<ApiResponse> {
  const { data } = await axiosInstance.post(`/student/order/capture`, {
    paymentId,
    payerId,
    orderId,
  });

  return data as ApiResponse;
}

export async function fetchStudentBoughtCoursesService(
  studentId: string
): Promise<ApiResponse<Course[]>> {
  const { data } = await axiosInstance.get(
    `/student/courses-bought/get/${studentId}`
  );

  return data as ApiResponse<Course[]>;
}

// Course progress services
export async function getCurrentCourseProgressService(
  userId: string,
  courseId: string
): Promise<ApiResponse<CourseProgress>> {
  const { data } = await axiosInstance.get(
    `/student/course-progress/get/${userId}/${courseId}`
  );

  return data as ApiResponse<CourseProgress>;
}

export async function markLectureAsViewedService(
  userId: string,
  courseId: string,
  lectureId: string
): Promise<ApiResponse> {
  const { data } = await axiosInstance.post(
    `/student/course-progress/mark-lecture-viewed`,
    {
      userId,
      courseId,
      lectureId,
    }
  );

  return data as ApiResponse;
}

export async function resetCourseProgressService(
  userId: string,
  courseId: string
): Promise<ApiResponse> {
  const { data } = await axiosInstance.post(
    `/student/course-progress/reset-progress`,
    {
      userId,
      courseId,
    }
  );

  return data as ApiResponse;
}
