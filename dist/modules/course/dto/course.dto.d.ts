import { Types } from 'mongoose';
export declare class CreateCourseDto {
    name: string;
    description?: string;
    instructor?: string;
    categoryIds: (Types.ObjectId | string)[];
    subCategoryIds: (Types.ObjectId | string)[];
    duration?: number;
    price?: number;
}
export declare class UpdateCourseDto {
    name?: string;
    description?: string;
    instructor?: string;
    categoryIds?: (Types.ObjectId | string)[];
    subCategoryIds?: (Types.ObjectId | string)[];
    duration?: number;
    price?: number;
}
//# sourceMappingURL=course.dto.d.ts.map