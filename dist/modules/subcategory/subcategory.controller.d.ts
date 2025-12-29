import { SubCategoryService } from './subcategory.service';
import { CreateSubCategoryDto, UpdateSubCategoryDto } from './dto/subcategory.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IResponse, IPaginationResult } from '../../common/interfaces';
import { SubCategory } from './schemas/subcategory.schema';
export declare class SubCategoryController {
    private readonly subCategoryService;
    constructor(subCategoryService: SubCategoryService);
    create(createSubCategoryDto: CreateSubCategoryDto): Promise<IResponse<SubCategory>>;
    findAll(paginationDto: PaginationDto): Promise<IResponse<IPaginationResult<SubCategory>>>;
    findByCategoryId(categoryId: string): Promise<IResponse<SubCategory[]>>;
    findById(id: string): Promise<IResponse<SubCategory>>;
    update(id: string, updateSubCategoryDto: UpdateSubCategoryDto): Promise<IResponse<SubCategory>>;
    delete(id: string): Promise<IResponse<{
        message: string;
    }>>;
    permanentDelete(id: string): Promise<IResponse<{
        message: string;
    }>>;
    restore(id: string): Promise<IResponse<SubCategory>>;
}
//# sourceMappingURL=subcategory.controller.d.ts.map