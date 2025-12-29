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
exports.AggregationService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const category_schema_1 = require("../modules/category/schemas/category.schema");
let AggregationService = class AggregationService {
    constructor(categoryModel) {
        this.categoryModel = categoryModel;
    }
    async getCategoryWithSubCategoryCounts() {
        const result = await this.categoryModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                },
            },
            {
                $lookup: {
                    from: 'subcategories',
                    localField: '_id',
                    foreignField: 'categoryId',
                    as: 'subCategories',
                },
            },
            {
                $addFields: {
                    subCategoryCount: {
                        $size: {
                            $filter: {
                                input: '$subCategories',
                                as: 'sub',
                                cond: { $eq: ['$$sub.isDeleted', false] },
                            },
                        },
                    },
                },
            },
            {
                $project: {
                    _id: 1,
                    name: 1,
                    description: 1,
                    subCategoryCount: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    subCategories: 0,
                },
            },
            {
                $sort: {
                    subCategoryCount: -1,
                    name: 1,
                },
            },
        ]);
        return result;
    }
    async getCategoryWithSubCategoryCountsPaginated(page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const result = await this.categoryModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                },
            },
            {
                $lookup: {
                    from: 'subcategories',
                    localField: '_id',
                    foreignField: 'categoryId',
                    as: 'subCategories',
                },
            },
            {
                $addFields: {
                    subCategoryCount: {
                        $size: {
                            $filter: {
                                input: '$subCategories',
                                as: 'sub',
                                cond: { $eq: ['$$sub.isDeleted', false] },
                            },
                        },
                    },
                },
            },
            {
                $facet: {
                    metadata: [{ $count: 'total' }],
                    data: [
                        {
                            $project: {
                                _id: 1,
                                name: 1,
                                description: 1,
                                subCategoryCount: 1,
                                createdAt: 1,
                                updatedAt: 1,
                            },
                        },
                        { $sort: { subCategoryCount: -1, name: 1 } },
                        { $skip: skip },
                        { $limit: limit },
                    ],
                },
            },
            {
                $project: {
                    data: 1,
                    total: { $arrayElemAt: ['$metadata.total', 0] },
                },
            },
        ]);
        const { data, total } = result[0] || { data: [], total: 0 };
        const pages = Math.ceil((total || 0) / limit);
        return { data, total: total || 0, pages };
    }
    async getCategoryWithSubCategoryAndCourseStats() {
        return this.categoryModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                },
            },
            {
                $lookup: {
                    from: 'subcategories',
                    localField: '_id',
                    foreignField: 'categoryId',
                    as: 'subCategories',
                },
            },
            {
                $unwind: {
                    path: '$subCategories',
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $lookup: {
                    from: 'courses',
                    let: { subCategoryId: '$subCategories._id' },
                    pipeline: [
                        {
                            $match: {
                                $expr: { $in: ['$$subCategoryId', '$subCategoryIds'] },
                                isDeleted: false,
                            },
                        },
                    ],
                    as: 'courses',
                },
            },
            {
                $group: {
                    _id: '$_id',
                    categoryName: { $first: '$name' },
                    categoryDescription: { $first: '$description' },
                    subCategories: {
                        $push: {
                            _id: '$subCategories._id',
                            name: '$subCategories.name',
                            courseCount: { $size: '$courses' },
                        },
                    },
                },
            },
            {
                $addFields: {
                    totalSubCategories: { $size: '$subCategories' },
                    totalCourses: {
                        $sum: '$subCategories.courseCount',
                    },
                },
            },
            {
                $sort: {
                    totalSubCategories: -1,
                    categoryName: 1,
                },
            },
        ]);
    }
};
exports.AggregationService = AggregationService;
exports.AggregationService = AggregationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(category_schema_1.Category.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AggregationService);
//# sourceMappingURL=aggregation.service.js.map