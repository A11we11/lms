import { Route, Routes } from "react-router-dom";

import { useContext } from "react";

import NotFoundPage from "./pages/not-found";
import StudentViewCourseProgressPage from "./pages/student/course-progress";
import StudentCoursesPage from "./pages/student/student-courses";
import PaypalPaymentReturnPage from "./pages/student/payment-return";
import StudentViewCourseDetailsPage from "./pages/student/course-details";
import StudentViewCoursesPage from "./pages/student/courses";
import StudentHomePage from "./pages/student/home";
import StudentViewCommonLayout from "./components/student-view/common-layout";
import AddNewCoursePage from "./pages/instructor/add-new-course";
import InstructorDashboardpage from "./pages/instructor";
import { AuthContext } from "./context/auth-context";
import RouteGuard from "./components/route-guard";
import AuthPage from "./pages/auth";

function App() {
  const authContext = useContext(AuthContext);

  // Add null check
  if (!authContext) {
    // Handle the case where context is not available
    // You could return a loading spinner or redirect to login
    return <div>Loading...</div>;
  }

  const { auth } = authContext;

  return (
    <Routes>
      <Route
        path="/auth"
        element={
          <RouteGuard
            element={<AuthPage />}
            authenticated={auth?.authenticate}
            user={auth?.user as any}
          />
        }
      />
      <Route
        path="/instructor"
        element={
          <RouteGuard
            element={<InstructorDashboardpage />}
            authenticated={auth?.authenticate}
            user={auth?.user as any}
          />
        }
      />
      <Route
        path="/instructor/create-new-course"
        element={
          <RouteGuard
            element={<AddNewCoursePage />}
            authenticated={auth?.authenticate}
            user={auth?.user as any}
          />
        }
      />
      <Route
        path="/instructor/edit-course/:courseId"
        element={
          <RouteGuard
            element={<AddNewCoursePage />}
            authenticated={auth?.authenticate}
            user={auth?.user as any}
          />
        }
      />
      <Route
        path="/"
        element={
          <RouteGuard
            element={<StudentViewCommonLayout />}
            authenticated={auth?.authenticate}
            user={auth?.user as any}
          />
        }
      >
        <Route path="" element={<StudentHomePage />} />
        <Route path="home" element={<StudentHomePage />} />
        <Route path="courses" element={<StudentViewCoursesPage />} />
        <Route
          path="course/details/:id"
          element={<StudentViewCourseDetailsPage />}
        />
        <Route path="payment-return" element={<PaypalPaymentReturnPage />} />
        <Route path="student-courses" element={<StudentCoursesPage />} />
        <Route
          path="course-progress/:id"
          element={<StudentViewCourseProgressPage />}
        />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
