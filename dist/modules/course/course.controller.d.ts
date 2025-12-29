import { CourseService } from './course.service';
import { CreateCourseDto, UpdateCourseDto } from './dto/course.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IResponse, IPaginationResult } from '../../common/interfaces';
import { Course } from './schemas/course.schema';
export declare class CourseController {
    private readonly courseService;
    constructor(courseService: CourseService);
    create(createCourseDto: CreateCourseDto): Promise<IResponse<Course>>;
    findAll(paginationDto: PaginationDto): Promise<IResponse<IPaginationResult<Course>>>;
    findByCategory(categoryId: string): Promise<IResponse<Course[]>>;
    findBySubCategory(subCategoryId: string): Promise<IResponse<Course[]>>;
    findById(id: string): Promise<IResponse<Course>>;
    update(id: string, updateCourseDto: UpdateCourseDto): Promise<IResponse<Course>>;
    delete(id: string): Promise<IResponse<{
        message: string;
    }>>;
    permanentDelete(id: string): Promise<IResponse<{
        message: string;
    }>>;
    restore(id: string): Promise<IResponse<Course>>;
}
//# sourceMappingURL=course.controller.d.ts.map