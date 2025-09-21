import { LessonModel } from "./lesson.model";

export interface CourseModel {
    _id: string; // Chave Primária
    name: string;
    category: string;
    lessons?: LessonModel[];
}
