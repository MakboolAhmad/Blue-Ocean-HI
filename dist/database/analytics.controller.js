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
exports.AnalyticsController = void 0;
const common_1 = require("@nestjs/common");
const aggregation_service_1 = require("./aggregation.service");
let AnalyticsController = class AnalyticsController {
    constructor(aggregationService) {
        this.aggregationService = aggregationService;
    }
    async getCategoryWithSubCategoryCounts() {
        const data = await this.aggregationService.getCategoryWithSubCategoryCounts();
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Category subcategory counts retrieved successfully',
            data,
        };
    }
    async getCategoryWithSubCategoryCountsPaginated(page, limit) {
        const pageNum = parseInt(page || '1') || 1;
        const limitNum = parseInt(limit || '10') || 10;
        const data = await this.aggregationService.getCategoryWithSubCategoryCountsPaginated(pageNum, limitNum);
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Paginated category subcategory counts retrieved successfully',
            data,
        };
    }
    async getCategoryWithSubCategoryAndCourseStats() {
        const data = await this.aggregationService.getCategoryWithSubCategoryAndCourseStats();
        return {
            success: true,
            statusCode: common_1.HttpStatus.OK,
            message: 'Category subcategory course stats retrieved successfully',
            data,
        };
    }
};
exports.AnalyticsController = AnalyticsController;
__decorate([
    (0, common_1.Get)('category-subcategory-count'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AnalyticsController.prototype, "getCategoryWithSubCategoryCounts", null);
__decorate([
    (0, common_1.Get)('category-subcategory-count-paginated'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AnalyticsController.prototype, "getCategoryWithSubCategoryCountsPaginated", null);
__decorate([
    (0, common_1.Get)('category-subcategory-course-stats'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AnalyticsController.prototype, "getCategoryWithSubCategoryAndCourseStats", null);
exports.AnalyticsController = AnalyticsController = __decorate([
    (0, common_1.Controller)('analytics'),
    __metadata("design:paramtypes", [aggregation_service_1.AggregationService])
], AnalyticsController);
//# sourceMappingURL=analytics.controller.js.map