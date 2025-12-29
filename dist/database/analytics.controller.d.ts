import { AggregationService } from './aggregation.service';
import { IResponse } from '../common/interfaces';
export declare class AnalyticsController {
    private readonly aggregationService;
    constructor(aggregationService: AggregationService);
    getCategoryWithSubCategoryCounts(): Promise<IResponse<any[]>>;
    getCategoryWithSubCategoryCountsPaginated(page?: string, limit?: string): Promise<IResponse<any>>;
    getCategoryWithSubCategoryAndCourseStats(): Promise<IResponse<any[]>>;
}
//# sourceMappingURL=analytics.controller.d.ts.map