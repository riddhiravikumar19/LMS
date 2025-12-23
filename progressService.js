export const markLessonDone = (courseId, lessonId) => {
  const key = `progress_${courseId}`;
  const data = JSON.parse(localStorage.getItem(key)) || [];
  if (!data.includes(lessonId)) {
    data.push(lessonId);
    localStorage.setItem(key, JSON.stringify(data));
  }
};

export const getProgress = (course) => {
  const done = JSON.parse(
    localStorage.getItem(`progress_${course.id}`)
  ) || [];
  return Math.round((done.length / course.lessons.length) * 100);
};
