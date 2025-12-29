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
exports.SubCategoryService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const subcategory_schema_1 = require("./schemas/subcategory.schema");
const category_service_1 = require("../category/category.service");
let SubCategoryService = class SubCategoryService {
    constructor(subCategoryModel, categoryService) {
        this.subCategoryModel = subCategoryModel;
        this.categoryService = categoryService;
    }
    async create(createSubCategoryDto) {
        await this.categoryService.findById(createSubCategoryDto.categoryId.toString());
        const existingSubCategory = await this.subCategoryModel.findOne({
            name: createSubCategoryDto.name,
            isDeleted: false,
        });
        if (existingSubCategory) {
            throw new common_1.BadRequestException('SubCategory with this name already exists');
        }
        const newSubCategory = new this.subCategoryModel({
            ...createSubCategoryDto,
            categoryId: new mongoose_2.Types.ObjectId(createSubCategoryDto.categoryId),
        });
        return await newSubCategory.save();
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
            this.subCategoryModel
                .find(query)
                .sort(this.parseSortString(paginationDto.sort))
                .skip(skip)
                .limit(limit)
                .populate('categoryId'),
            this.subCategoryModel.countDocuments(query),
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
        const subCategory = await this.subCategoryModel.findOne({
            _id: id,
            isDeleted: false,
        }).populate('categoryId');
        if (!subCategory) {
            throw new common_1.NotFoundException(`SubCategory with ID ${id} not found`);
        }
        return subCategory;
    }
    async findByCategoryId(categoryId) {
        return this.subCategoryModel.find({
            categoryId: new mongoose_2.Types.ObjectId(categoryId),
            isDeleted: false,
        });
    }
    async update(id, updateSubCategoryDto) {
        if (updateSubCategoryDto.categoryId) {
            await this.categoryService.findById(updateSubCategoryDto.categoryId.toString());
        }
        if (updateSubCategoryDto.name) {
            const existingSubCategory = await this.subCategoryModel.findOne({
                name: updateSubCategoryDto.name,
                _id: { $ne: id },
                isDeleted: false,
            });
            if (existingSubCategory) {
                throw new common_1.BadRequestException('SubCategory with this name already exists');
            }
        }
        const updateData = {
            ...updateSubCategoryDto,
            ...(updateSubCategoryDto.categoryId && {
                categoryId: new mongoose_2.Types.ObjectId(updateSubCategoryDto.categoryId),
            }),
        };
        const updatedSubCategory = await this.subCategoryModel.findByIdAndUpdate(id, updateData, { new: true, runValidators: true }).populate('categoryId');
        if (!updatedSubCategory) {
            throw new common_1.NotFoundException(`SubCategory with ID ${id} not found`);
        }
        return updatedSubCategory;
    }
    async delete(id) {
        const result = await this.subCategoryModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
        if (!result) {
            throw new common_1.NotFoundException(`SubCategory with ID ${id} not found`);
        }
        return { message: 'SubCategory soft deleted successfully' };
    }
    async permanentDelete(id) {
        const result = await this.subCategoryModel.findByIdAndDelete(id);
        if (!result) {
            throw new common_1.NotFoundException(`SubCategory with ID ${id} not found`);
        }
        return { message: 'SubCategory permanently deleted' };
    }
    async restore(id) {
        const subCategory = await this.subCategoryModel.findByIdAndUpdate(id, { isDeleted: false }, { new: true }).populate('categoryId');
        if (!subCategory) {
            throw new common_1.NotFoundException(`SubCategory with ID ${id} not found`);
        }
        return subCategory;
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
exports.SubCategoryService = SubCategoryService;
exports.SubCategoryService = SubCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(subcategory_schema_1.SubCategory.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        category_service_1.CategoryService])
], SubCategoryService);
//# sourceMappingURL=subcategory.service.js.map