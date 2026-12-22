import { MODULES_PART_1 } from './curriculum-part1.mjs';
import { MODULES_PART_2 } from './curriculum-part2.mjs';

export const DRIVING_MODULES = [...MODULES_PART_1, ...MODULES_PART_2];

export const DRIVING_LESSONS = DRIVING_MODULES.flatMap((m) =>
  m.lessons.map((l) => ({ ...l, moduleCode: m.code, moduleTitle: m.title })),
);

const MODULE_MAP = new Map(DRIVING_MODULES.map((m) => [m.id, m]));
const LESSON_MAP = new Map(DRIVING_LESSONS.map((l) => [l.id, l]));

export function getDrivingModule(moduleId) {
  return MODULE_MAP.get(moduleId) || null;
}

export function getDrivingLesson(lessonId) {
  return LESSON_MAP.get(lessonId) || null;
}
