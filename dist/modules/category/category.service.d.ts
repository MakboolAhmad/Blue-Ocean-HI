import { Model } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IPaginationResult } from '../../common/interfaces';
export declare class CategoryService {
    private categoryModel;
    constructor(categoryModel: Model<CategoryDocument>);
    create(createCategoryDto: CreateCategoryDto): Promise<Category>;
    findAll(paginationDto: PaginationDto): Promise<IPaginationResult<Category>>;
    findById(id: string): Promise<Category>;
    update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<Category>;
    delete(id: string): Promise<{
        message: string;
    }>;
    permanentDelete(id: string): Promise<{
        message: string;
    }>;
    restore(id: string): Promise<Category>;
    private parseSortString;
}
//# sourceMappingURL=category.service.d.ts.map