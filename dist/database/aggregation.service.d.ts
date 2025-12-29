import { Model } from 'mongoose';
import { Category } from '../modules/category/schemas/category.schema';
export interface CategoryWithSubCategoryCount {
    _id: string;
    name: string;
    description: string;
    subCategoryCount: number;
    createdAt: Date;
    updatedAt: Date;
}
export declare class AggregationService {
    private categoryModel;
    constructor(categoryModel: Model<Category>);
    getCategoryWithSubCategoryCounts(): Promise<CategoryWithSubCategoryCount[]>;
    getCategoryWithSubCategoryCountsPaginated(page?: number, limit?: number): Promise<{
        data: CategoryWithSubCategoryCount[];
        total: number;
        pages: number;
    }>;
    getCategoryWithSubCategoryAndCourseStats(): Promise<any[]>;
}
//# sourceMappingURL=aggregation.service.d.ts.map