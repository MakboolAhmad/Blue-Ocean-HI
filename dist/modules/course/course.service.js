"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const course_schema_1 = require("./schemas/course.schema");
const category_service_1 = require("../category/category.service");
const subcategory_service_1 = require("../subcategory/subcategory.service");
let CourseService = class CourseService {
    constructor(courseModel, categoryService, subCategoryService) {
        this.courseModel = courseModel;
        this.categoryService = categoryService;
        this.subCategoryService = subCategoryService;
    }
    async create(createCourseDto) {
        const session = await this.courseModel.startSession();
        session.startTransaction();
        try {
            const existingCourse = await this.courseModel.findOne({
                name: createCourseDto.name,
                isDeleted: false,
            });
            if (existingCourse) {
                throw new common_1.BadRequestException('Course with this name already exists');
            }
            const categoryIds = createCourseDto.categoryIds.map((id) => new mongoose_2.Types.ObjectId(id));
            const subCategoryIds = createCourseDto.subCategoryIds.map((id) => new mongoose_2.Types.ObjectId(id));
            for (const categoryId of categoryIds) {
                await this.categoryService.findById(categoryId.toString());
            }
            for (const subCategoryId of subCategoryIds) {
                const subCategory = await this.subCategoryService.findById(subCategoryId.toString());
                const belongsToCategory = categoryIds.some((catId) => catId.toString() === subCategory.categoryId.toString());
                if (!belongsToCategory) {
                    throw new common_1.BadRequestException(`SubCategory ${subCategoryId} does not belong to any of the selected categories`);
                }
            }
            const newCourse = new this.courseModel({
                ...createCourseDto,
                categoryIds,
                subCategoryIds,
            });
            const savedCourse = await newCourse.save({ session });
            await session.commitTransaction();
            return savedCourse;
        }
        catch (error) {
            await session.abortTransaction();
            throw error;
        }
        finally {
            await session.endSession();
        }
    }
    async findAll(paginationDto) {
        const page = paginationDto.page || 1;
        const limit = paginationDto.limit || 10;
        const skip = (page - 1) * limit;
        const query = { isDeleted: false };
        if (paginationDto.search) {
            query.name = { $regex: paginationDto.search, $options: 'i' };
        }
        const [data, total] = await Promise.all([
            this.courseModel
                .find(query)
                .sort(this.parseSortString(paginationDto.sort))
                .skip(skip)
                .limit(limit)
                .populate('categoryIds')
                .populate('subCategoryIds'),
            this.courseModel.countDocuments(query),
        ]);
        return {
            data,
            total,
            page,
            limit,
            pages: Math.ceil(total / limit),
        };
    }
    async findById(id) {
        const course = await this.courseModel
            .findOne({
            _id: id,
            isDeleted: false,
        })
            .populate('categoryIds')
            .populate('subCategoryIds');
        if (!course) {
            throw new common_1.NotFoundException(`Course with ID ${id} not found`);
        }
        return course;
    }
    async findByCategory(categoryId) {
        return this.courseModel
            .find({
            categoryIds: new mongoose_2.Types.ObjectId(categoryId),
            isDeleted: false,
        })
            .populate('categoryIds')
            .populate('subCategoryIds');
    }
    async findBySubCategory(subCategoryId) {
        return this.courseModel
            .find({
            subCategoryIds: new mongoose_2.Types.ObjectId(subCategoryId),
            isDeleted: false,
        })
            .populate('categoryIds')
            .populate('subCategoryIds');
    }
    async update(id, updateCourseDto) {
        const session = await this.courseModel.startSession();
        session.startTransaction();
        try {
            if (updateCourseDto.name) {
                const existingCourse = await this.courseModel.findOne({
                    name: updateCourseDto.name,
                    _id: { $ne: id },
                    isDeleted: false,
                });
                if (existingCourse) {
                    throw new common_1.BadRequestException('Course with this name already exists');
                }
            }
            let updateData = { ...updateCourseDto };
            if (updateCourseDto.categoryIds) {
                const categoryIds = updateCourseDto.categoryIds.map((id) => new mongoose_2.Types.ObjectId(id));
                for (const categoryId of categoryIds) {
                    await this.categoryService.findById(categoryId.toString());
                }
                updateData.categoryIds = categoryIds;
            }
            if (updateCourseDto.subCategoryIds) {
                const subCategoryIds = updateCourseDto.subCategoryIds.map((id) => new mongoose_2.Types.ObjectId(id));
                const categoryIds = updateData.categoryIds || (await this.getCourseCategories(id));
                for (const subCategoryId of subCategoryIds) {
                    const subCategory = await this.subCategoryService.findById(subCategoryId.toString());
                    const belongsToCategory = categoryIds.some((catId) => catId.toString() === subCategory.categoryId.toString());
                    if (!belongsToCategory) {
                        throw new common_1.BadRequestException(`SubCategory ${subCategoryId} does not belong to any of the selected categories`);
                    }
                }
                updateData.subCategoryIds = subCategoryIds;
            }
            const updatedCourse = await this.courseModel
                .findByIdAndUpdate(id, updateData, { new: true, runValidators: true, session })
                .populate('categoryIds')
                .populate('subCategoryIds');
            if (!updatedCourse) {
                throw new common_1.NotFoundException(`Course with ID ${id} not found`);
            }
            await session.commitTransaction();
            return updatedCourse;
        }
        catch (error) {
            await session.abortTransaction();
            throw error;
        }
        finally {
            await session.endSession();
        }
    }
    async delete(id) {
        const result = await this.courseModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
        if (!result) {
            throw new common_1.NotFoundException(`Course with ID ${id} not found`);
        }
        return { message: 'Course soft deleted successfully' };
    }
    async permanentDelete(id) {
        const result = await this.courseModel.findByIdAndDelete(id);
        if (!result) {
            throw new common_1.NotFoundException(`Course with ID ${id} not found`);
        }
        return { message: 'Course permanently deleted' };
    }
    async restore(id) {
        const course = await this.courseModel
            .findByIdAndUpdate(id, { isDeleted: false }, { new: true })
            .populate('categoryIds')
            .populate('subCategoryIds');
        if (!course) {
            throw new common_1.NotFoundException(`Course with ID ${id} not found`);
        }
        return course;
    }
    async getCourseCategories(courseId) {
        const course = await this.courseModel.findById(courseId);
        return course?.categoryIds || [];
    }
    parseSortString(sortStr) {
        if (!sortStr)
            return { createdAt: -1 };
        const sortObject = {};
        const fields = sortStr.split(',');
        fields.forEach((field) => {
            if (field.startsWith('-')) {
                sortObject[field.substring(1)] = -1;
            }
            else {
                sortObject[field] = 1;
            }
        });
        return sortObject;
    }
};
exports.CourseService = CourseService;
exports.CourseService = CourseService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(course_schema_1.Course.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        category_service_1.CategoryService,
        subcategory_service_1.SubCategoryService])
], CourseService);
//# sourceMappingURL=course.service.js.map