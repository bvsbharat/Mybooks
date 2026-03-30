import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";
import TrialBanner from "../components/TrialBanner";

export default function MyCoursesPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 list-none p-0 m-0">
        {courses.map((course) => (
          <li key={course.id}>
            <CourseCard course={course} />
          </li>
        ))}
      </ul>
    </main>
  );
}
