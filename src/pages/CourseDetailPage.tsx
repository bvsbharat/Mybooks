import { useParams, Navigate, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { getCourse, getLesson } from "../data/courses";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { useZenMode } from "../context/ZenModeContext";

const CONTENT_PATH_MAP: Record<string, string> = {
  "system-design-interview": "system-design-interview",
  "coding-interview-patterns": "coding-interview-patterns",
  "object-oriented-design-interview": "object-oriented-design-interview",
  "machine-learning-system-design-interview": "machine-learning-system-design-interview",
  "mobile-system-design-interview": "mobile-system-design-interview",
  "generative-ai-system-design-interview": "generative-ai-system-design-interview",
};

export default function CourseDetailPage() {
  const { courseSlug, lessonSlug } = useParams<{ courseSlug: string; lessonSlug: string }>();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [lessonHtml, setLessonHtml] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { zenMode, toggleZenMode, themeColors } = useZenMode();
  const contentRef = useRef<HTMLDivElement>(null);

  const course = courseSlug ? getCourse(courseSlug) : undefined;

  // Escape key exits zen mode
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && zenMode) toggleZenMode();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [zenMode, toggleZenMode]);

  // Scroll to top on lesson change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [lessonSlug]);

  useEffect(() => {
    if (!course || !lessonSlug) return;

    setLoading(true);
    setLessonHtml(null);

    const contentDir = CONTENT_PATH_MAP[course.slug];
    if (!contentDir) {
      setLoading(false);
      return;
    }

    fetch(`/content/${contentDir}/${lessonSlug}.html`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.text();
      })
      .then((html) => {
        setLessonHtml(html);
        setLoading(false);
      })
      .catch(() => {
        setLessonHtml(null);
        setLoading(false);
      });
  }, [course, lessonSlug]);

  if (!course || !lessonSlug) return <Navigate to="/" replace />;

  const lesson = getLesson(course, lessonSlug);
  if (!lesson) return <Navigate to={`/courses/${course.slug}/${course.lessons[0].slug}`} replace />;

  const currentIndex = course.lessons.findIndex((l) => l.slug === lessonSlug);
  const prevLesson = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < course.lessons.length - 1 ? course.lessons[currentIndex + 1] : null;

  // Apply theme to content area
  const contentStyle = {
    backgroundColor: themeColors.bg,
    color: themeColors.text,
    minHeight: zenMode ? "100vh" : undefined,
    transition: "background-color 0.3s ease, color 0.3s ease",
  };

  return (
    <div className="flex flex-1 min-h-0">
      <Sidebar
        course={course}
        activeLessonSlug={lessonSlug}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0" style={contentStyle} ref={contentRef}>
        {/* Mobile top bar — hidden in zen mode */}
        {!zenMode && (
          <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b bg-white sticky top-16 z-30" style={{ borderColor: themeColors.border }}>
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2"
              style={{ color: themeColors.textSecondary }}
              aria-label="Open lesson menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-sm font-medium truncate" style={{ color: themeColors.heading }}>{course.title}</span>
          </div>
        )}

        {/* Lesson content */}
        <main
          className={`flex-1 py-10 mx-auto w-full ${
            zenMode
              ? "px-8 sm:px-12 lg:px-20 max-w-[1100px] pt-16"
              : "px-6 sm:px-10 lg:px-16 xl:px-20 max-w-5xl"
          }`}
        >
          <article>
            {loading ? (
              <div className="flex items-center justify-center min-h-[200px]">
                <div className="animate-pulse" style={{ color: themeColors.textSecondary }}>Loading lesson content...</div>
              </div>
            ) : lessonHtml ? (
              <div
                className="lesson-content max-w-none"
                style={{
                  "--lc-text": themeColors.text,
                  "--lc-text-secondary": themeColors.textSecondary,
                  "--lc-heading": themeColors.heading,
                  "--lc-border": themeColors.border,
                  "--lc-code-bg": themeColors.codeBg,
                } as React.CSSProperties}
                dangerouslySetInnerHTML={{ __html: lessonHtml }}
              />
            ) : (
              <div>
                <div className="mb-6">
                  <span className="font-bold text-lg font-mono" style={{ color: "#48bb78" }}>{lesson.number}</span>
                  <h1 className="text-2xl sm:text-3xl font-bold mt-1 leading-tight" style={{ color: themeColors.heading }}>
                    {lesson.title}
                  </h1>
                </div>
                <div className="space-y-6">
                  <p style={{ color: themeColors.textSecondary }}>
                    This lesson covers the key concepts and principles of <strong style={{ color: themeColors.heading }}>{lesson.title}</strong>.
                    Understanding these fundamentals is essential for technical interviews and real-world system design.
                  </p>
                  <div className="rounded-xl p-8 flex items-center justify-center min-h-[200px]" style={{ backgroundColor: themeColors.codeBg, borderColor: themeColors.border, borderWidth: 1 }}>
                    <div className="text-center" style={{ color: themeColors.textSecondary }}>
                      <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-sm">Content coming soon</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Prev / Next navigation */}
            <div className="flex items-center justify-between mt-12 pt-6" style={{ borderTopWidth: 1, borderTopStyle: "solid", borderColor: themeColors.border }}>
              {prevLesson ? (
                <Link
                  to={`/courses/${course.slug}/${prevLesson.slug}`}
                  className="text-sm no-underline flex items-center gap-1 hover:opacity-80"
                  style={{ color: "#48bb78" }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  {prevLesson.title}
                </Link>
              ) : <div />}
              {nextLesson ? (
                <Link
                  to={`/courses/${course.slug}/${nextLesson.slug}`}
                  className="text-sm no-underline flex items-center gap-1 hover:opacity-80"
                  style={{ color: "#48bb78" }}
                >
                  {nextLesson.title}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ) : <div />}
            </div>
          </article>
        </main>

        {!zenMode && <Footer />}
      </div>
    </div>
  );
}
