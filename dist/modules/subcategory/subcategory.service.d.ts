import { Model } from 'mongoose';
import { SubCategory, SubCategoryDocument } from './schemas/subcategory.schema';
import { CreateSubCategoryDto, UpdateSubCategoryDto } from './dto/subcategory.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IPaginationResult } from '../../common/interfaces';
import { CategoryService } from '../category/category.service';
export declare class SubCategoryService {
    private subCategoryModel;
    private categoryService;
    constructor(subCategoryModel: Model<SubCategoryDocument>, categoryService: CategoryService);
    create(createSubCategoryDto: CreateSubCategoryDto): Promise<SubCategory>;
    findAll(paginationDto: PaginationDto): Promise<IPaginationResult<SubCategory>>;
    findById(id: string): Promise<SubCategory>;
    findByCategoryId(categoryId: string): Promise<SubCategory[]>;
    update(id: string, updateSubCategoryDto: UpdateSubCategoryDto): Promise<SubCategory>;
    delete(id: string): Promise<{
        message: string;
    }>;
    permanentDelete(id: string): Promise<{
        message: string;
    }>;
    restore(id: string): Promise<SubCategory>;
    private parseSortString;
}
//# sourceMappingURL=subcategory.service.d.ts.map