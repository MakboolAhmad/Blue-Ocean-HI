import { CategoryService } from './category.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IResponse, IPaginationResult } from '../../common/interfaces';
import { Category } from './schemas/category.schema';
export declare class CategoryController {
    private readonly categoryService;
    constructor(categoryService: CategoryService);
    create(createCategoryDto: CreateCategoryDto): Promise<IResponse<Category>>;
    findAll(paginationDto: PaginationDto): Promise<IResponse<IPaginationResult<Category>>>;
    findById(id: string): Promise<IResponse<Category>>;
    update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<IResponse<Category>>;
    delete(id: string): Promise<IResponse<{
        message: string;
    }>>;
    permanentDelete(id: string): Promise<IResponse<{
        message: string;
    }>>;
    restore(id: string): Promise<IResponse<Category>>;
}
//# sourceMappingURL=category.controller.d.ts.map