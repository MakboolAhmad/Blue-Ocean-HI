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
exports.CategoryService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const category_schema_1 = require("./schemas/category.schema");
let CategoryService = class CategoryService {
    constructor(categoryModel) {
        this.categoryModel = categoryModel;
    }
    async create(createCategoryDto) {
        const existingCategory = await this.categoryModel.findOne({
            name: createCategoryDto.name,
            isDeleted: false,
        });
        if (existingCategory) {
            throw new common_1.BadRequestException('Category with this name already exists');
        }
        const newCategory = new this.categoryModel(createCategoryDto);
        return await newCategory.save();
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
            this.categoryModel.find(query).sort(this.parseSortString(paginationDto.sort)).skip(skip).limit(limit),
            this.categoryModel.countDocuments(query),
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
        const category = await this.categoryModel.findOne({
            _id: id,
            isDeleted: false,
        });
        if (!category) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        return category;
    }
    async update(id, updateCategoryDto) {
        if (updateCategoryDto.name) {
            const existingCategory = await this.categoryModel.findOne({
                name: updateCategoryDto.name,
                _id: { $ne: id },
                isDeleted: false,
            });
            if (existingCategory) {
                throw new common_1.BadRequestException('Category with this name already exists');
            }
        }
        const updatedCategory = await this.categoryModel.findByIdAndUpdate(id, updateCategoryDto, { new: true, runValidators: true });
        if (!updatedCategory) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        return updatedCategory;
    }
    async delete(id) {
        const result = await this.categoryModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
        if (!result) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        return { message: 'Category soft deleted successfully' };
    }
    async permanentDelete(id) {
        const result = await this.categoryModel.findByIdAndDelete(id);
        if (!result) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        return { message: 'Category permanently deleted' };
    }
    async restore(id) {
        const category = await this.categoryModel.findByIdAndUpdate(id, { isDeleted: false }, { new: true });
        if (!category) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        return category;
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
exports.CategoryService = CategoryService;
exports.CategoryService = CategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(category_schema_1.Category.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CategoryService);
//# sourceMappingURL=category.service.js.map