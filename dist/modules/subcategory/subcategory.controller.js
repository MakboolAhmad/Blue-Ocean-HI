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
exports.SubCategoryController = void 0;
const common_1 = require("@nestjs/common");
const subcategory_service_1 = require("./subcategory.service");
const subcategory_dto_1 = require("./dto/subcategory.dto");
const pagination_dto_1 = require("../../common/dto/pagination.dto");
let SubCategoryController = class SubCategoryController {
    constructor(subCategoryService) {
        this.subCategoryService = subCategoryService;
    }
    async create(createSubCategoryDto) {
        const data = await this.subCategoryService.create(createSubCategoryDto);
        return {
            success: true,
            statusCode: common_1.HttpStatus.CREATED,
            message: 'SubCategory created successfully',
            data,
        };
    }
    async findAll(paginationDto) {
        const data = await this.subCategoryService.findAll(paginationDto);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'SubCategories retrieved successfully',
            data,
        };
    }
    async findByCategoryId(categoryId) {
        const data = await this.subCategoryService.findByCategoryId(categoryId);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'SubCategories for category retrieved successfully',
            data,
        };
    }
    async findById(id) {
        const data = await this.subCategoryService.findById(id);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'SubCategory retrieved successfully',
            data,
        };
    }
    async update(id, updateSubCategoryDto) {
        const data = await this.subCategoryService.update(id, updateSubCategoryDto);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'SubCategory updated successfully',
            data,
        };
    }
    async delete(id) {
        const data = await this.subCategoryService.delete(id);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'SubCategory soft deleted successfully',
            data,
        };
    }
    async permanentDelete(id) {
        const data = await this.subCategoryService.permanentDelete(id);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'SubCategory permanently deleted',
            data,
        };
    }
    async restore(id) {
        const data = await this.subCategoryService.restore(id);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'SubCategory restored successfully',
            data,
        };
    }
};
exports.SubCategoryController = SubCategoryController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subcategory_dto_1.CreateSubCategoryDto]),
    __metadata("design:returntype", Promise)
], SubCategoryController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_dto_1.PaginationDto]),
    __metadata("design:returntype", Promise)
], SubCategoryController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('category/:categoryId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('categoryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SubCategoryController.prototype, "findByCategoryId", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SubCategoryController.prototype, "findById", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, subcategory_dto_1.UpdateSubCategoryDto]),
    __metadata("design:returntype", Promise)
], SubCategoryController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SubCategoryController.prototype, "delete", null);
__decorate([
    (0, common_1.Delete)(':id/permanent'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SubCategoryController.prototype, "permanentDelete", null);
__decorate([
    (0, common_1.Put)(':id/restore'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SubCategoryController.prototype, "restore", null);
exports.SubCategoryController = SubCategoryController = __decorate([
    (0, common_1.Controller)('subcategories'),
    __metadata("design:paramtypes", [subcategory_service_1.SubCategoryService])
], SubCategoryController);
//# sourceMappingURL=subcategory.controller.js.map