import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MyCoursesPage from "./pages/MyCoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import { ZenModeProvider } from "./context/ZenModeContext";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ZenModeProvider>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <MyCoursesPage />
              </Layout>
            }
          />
          <Route
            path="/courses/:courseSlug/:lessonSlug"
            element={
              <div className="min-h-screen flex flex-col">
                <Header />
                <CourseDetailPage />
              </div>
            }
          />
        </Routes>
      </ZenModeProvider>
    </BrowserRouter>
  );
}
