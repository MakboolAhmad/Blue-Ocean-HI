import { Types } from 'mongoose';
export declare class CreateSubCategoryDto {
    name: string;
    description?: string;
    categoryId: Types.ObjectId | string;
}
export declare class UpdateSubCategoryDto {
    name?: string;
    description?: string;
    categoryId?: Types.ObjectId | string;
}
//# sourceMappingURL=subcategory.dto.d.ts.map