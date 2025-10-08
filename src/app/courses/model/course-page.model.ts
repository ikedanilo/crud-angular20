import { CourseModel } from "./course.model";

export interface CoursePageModel {
    courses: CourseModel[],
    totalElements: number,
    totalPages: number
}
