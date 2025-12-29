import { Model } from 'mongoose';
import { Course, CourseDocument } from './schemas/course.schema';
import { CreateCourseDto, UpdateCourseDto } from './dto/course.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IPaginationResult } from '../../common/interfaces';
import { CategoryService } from '../category/category.service';
import { SubCategoryService } from '../subcategory/subcategory.service';
export declare class CourseService {
    private courseModel;
    private categoryService;
    private subCategoryService;
    constructor(courseModel: Model<CourseDocument>, categoryService: CategoryService, subCategoryService: SubCategoryService);
    create(createCourseDto: CreateCourseDto): Promise<Course>;
    findAll(paginationDto: PaginationDto): Promise<IPaginationResult<Course>>;
    findById(id: string): Promise<Course>;
    findByCategory(categoryId: string): Promise<Course[]>;
    findBySubCategory(subCategoryId: string): Promise<Course[]>;
    update(id: string, updateCourseDto: UpdateCourseDto): Promise<Course>;
    delete(id: string): Promise<{
        message: string;
    }>;
    permanentDelete(id: string): Promise<{
        message: string;
    }>;
    restore(id: string): Promise<Course>;
    private getCourseCategories;
    private parseSortString;
}
//# sourceMappingURL=course.service.d.ts.map