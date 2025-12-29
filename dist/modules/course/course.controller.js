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
exports.CourseController = void 0;
const common_1 = require("@nestjs/common");
const course_service_1 = require("./course.service");
const course_dto_1 = require("./dto/course.dto");
const pagination_dto_1 = require("../../common/dto/pagination.dto");
let CourseController = class CourseController {
    constructor(courseService) {
        this.courseService = courseService;
    }
    async create(createCourseDto) {
        const data = await this.courseService.create(createCourseDto);
        return {
            success: true,
            statusCode: common_1.HttpStatus.CREATED,
            message: 'Course created successfully',
            data,
        };
    }
    async findAll(paginationDto) {
        const data = await this.courseService.findAll(paginationDto);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Courses retrieved successfully',
            data,
        };
    }
    async findByCategory(categoryId) {
        const data = await this.courseService.findByCategory(categoryId);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Courses for category retrieved successfully',
            data,
        };
    }
    async findBySubCategory(subCategoryId) {
        const data = await this.courseService.findBySubCategory(subCategoryId);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Courses for subcategory retrieved successfully',
            data,
        };
    }
    async findById(id) {
        const data = await this.courseService.findById(id);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Course retrieved successfully',
            data,
        };
    }
    async update(id, updateCourseDto) {
        const data = await this.courseService.update(id, updateCourseDto);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Course updated successfully',
            data,
        };
    }
    async delete(id) {
        const data = await this.courseService.delete(id);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Course soft deleted successfully',
            data,
        };
    }
    async permanentDelete(id) {
        const data = await this.courseService.permanentDelete(id);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Course permanently deleted',
            data,
        };
    }
    async restore(id) {
        const data = await this.courseService.restore(id);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Course restored successfully',
            data,
        };
    }
};
exports.CourseController = CourseController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [course_dto_1.CreateCourseDto]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_dto_1.PaginationDto]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('category/:categoryId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('categoryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "findByCategory", null);
__decorate([
    (0, common_1.Get)('subcategory/:subCategoryId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('subCategoryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "findBySubCategory", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "findById", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, course_dto_1.UpdateCourseDto]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "delete", null);
__decorate([
    (0, common_1.Delete)(':id/permanent'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "permanentDelete", null);
__decorate([
    (0, common_1.Put)(':id/restore'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CourseController.prototype, "restore", null);
exports.CourseController = CourseController = __decorate([
    (0, common_1.Controller)('courses'),
    __metadata("design:paramtypes", [course_service_1.CourseService])
], CourseController);
//# sourceMappingURL=course.controller.js.map