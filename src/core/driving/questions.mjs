import { QUESTIONS_PART_1 } from './questions-part1.mjs';
import { QUESTIONS_PART_2 } from './questions-part2.mjs';

export const DRIVING_QUESTIONS = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];

const QUESTION_MAP = new Map(DRIVING_QUESTIONS.map((item) => [item.id, item]));

export function getDrivingQuestion(questionId) {
  return QUESTION_MAP.get(questionId) || null;
}

export function getQuestionsByTopic(topicId) {
  return DRIVING_QUESTIONS.filter((item) => item.topicId === topicId);
}

export function getQuestionsByLesson(lessonId) {
  return DRIVING_QUESTIONS.filter((item) => item.lessonId === lessonId);
}
