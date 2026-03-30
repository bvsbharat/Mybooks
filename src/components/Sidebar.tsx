import { Link } from "react-router-dom";
import type { Course } from "../data/courses";
import { useZenMode } from "../context/ZenModeContext";

interface SidebarProps {
  course: Course;
  activeLessonSlug: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ course, activeLessonSlug, isOpen, onClose }: SidebarProps) {
  const { zenMode } = useZenMode();

  if (zenMode) return null;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          role="presentation"
        />
      )}

      <aside
        className={`
          fixed top-16 left-0 bottom-0 w-72 bg-sidebar-bg text-white z-50
          transform transition-transform duration-200 ease-in-out overflow-y-auto
          lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:transform-none
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="p-5">
          <h2 className="text-base font-bold text-white mb-4 leading-snug">
            {course.title}
          </h2>
          <nav role="menu">
            {course.lessons.map((lesson) => {
              const isActive = lesson.slug === activeLessonSlug;
              return (
                <Link
                  key={lesson.slug}
                  to={`/courses/${course.slug}/${lesson.slug}`}
                  role="menuitem"
                  onClick={onClose}
                  className={`
                    flex items-start gap-3 px-3 py-2.5 rounded-lg text-sm no-underline transition-colors mb-0.5
                    ${isActive
                      ? "bg-sidebar-active text-white"
                      : "text-gray-400 hover:bg-sidebar-hover hover:text-gray-200"
                    }
                  `}
                >
                  <span className={`font-mono text-xs mt-0.5 shrink-0 ${isActive ? "text-brand" : "text-gray-500"}`}>
                    {lesson.number}
                  </span>
                  <span className={`font-medium leading-snug ${isActive ? "text-white" : ""}`}>
                    {lesson.title}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
