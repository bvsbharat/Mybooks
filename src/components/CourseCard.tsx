import { Link } from "react-router-dom";
import type { Course } from "../data/courses";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const firstLesson = course.lessons[0];
  const linkTo = course.comingSoon
    ? "#"
    : `/courses/${course.slug}/${firstLesson.slug}`;

  return (
    <Link
      to={linkTo}
      className="group relative block border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow no-underline cursor-pointer"
    >
      {course.comingSoon && (
        <span className="absolute top-3 right-3 z-10 bg-brand text-white text-[10px] font-bold uppercase px-2 py-1 rounded">
          Coming Soon
        </span>
      )}

      <div
        className="h-48 flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: course.color }}
      >
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-contain p-2"
        />
      </div>

      {/* Stats bar */}
      <div className="px-4 py-3 flex items-center gap-6 text-gray-500 text-xs border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span className="font-semibold text-gray-700">{course.lessonCount}</span>
          <span>Lessons</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
          </svg>
          <span className="font-semibold text-gray-700">{course.learners}</span>
          <span>Learners</span>
        </div>
      </div>
    </Link>
  );
}
