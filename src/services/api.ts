import {
    StudentRecord,
    InsightSummary,
    StudentDetail,
    MLRecommendation,
    FilterOptions
} from "@/types/learning";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:9000";

// Leaderboard Entry Interface
export interface LeaderboardEntry {
    rank: number;
    studentId: string;
    studentName: string;
    cohort: string;
    avgScore: number;
    completionRate: number;
    totalTimeSpent: number;
    totalActivities: number;
}

/**
 * GET /health
 */
export async function checkHealth(): Promise<{ status: string; time: string }> {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.json();
}

/**
 * GET /api/v1/data/sample
 */
export async function getSampleData(): Promise<StudentRecord[]> {
    const response = await fetch(`${API_BASE_URL}/api/v1/data/sample`);
    const result = await response.json();
    return result.data;
}

/**
 * POST /api/v1/data/import
 */
export async function importData(file: File): Promise<{ status: string; imported: number }> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(`${API_BASE_URL}/api/v1/data/import`, {
        method: 'POST',
        body: formData,
    });
    return response.json();
}

/**
 * GET /api/v1/insights/summary
 */
export async function getInsightSummary(
    filters: Partial<FilterOptions>
): Promise<InsightSummary> {
    const params = new URLSearchParams();
    if (filters.startDate) params.append('start', filters.startDate);
    if (filters.endDate) params.append('end', filters.endDate);
    if (filters.cohort) params.append('cohort', filters.cohort);
    if (filters.module) params.append('module', filters.module);

    const response = await fetch(`${API_BASE_URL}/api/v1/insights/summary?${params}`);
    return response.json();
}

/**
 * GET /api/v1/insights/student/:studentId
 */
export async function getStudentDetail(studentId: string): Promise<StudentDetail> {
    const response = await fetch(`${API_BASE_URL}/api/v1/insights/student/${studentId}`);
    return response.json();
}

/**
 * GET /api/v1/records
 */
export async function getRecords(
    filters: Partial<FilterOptions> & { limit?: number; offset?: number }
): Promise<StudentRecord[]> {
    const params = new URLSearchParams();
    if (filters.startDate) params.append('start', filters.startDate);
    if (filters.endDate) params.append('end', filters.endDate);
    if (filters.cohort) params.append('cohort', filters.cohort);
    if (filters.module) params.append('module', filters.module);
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.offset) params.append('offset', filters.offset.toString());

    const response = await fetch(`${API_BASE_URL}/api/v1/records?${params}`);
    const result = await response.json();
    return result.data;
}

/**
 * GET /api/v1/ml/recommendation/:studentId
 */
export async function getMLRecommendations(
    studentId: string
): Promise<MLRecommendation[]> {
    const response = await fetch(`${API_BASE_URL}/api/v1/ml/recommendation/${studentId}`);
    const result = await response.json();
    return result.recommendations;
}

/**
 * GET /api/v1/insights/leaderboard
 */
export async function getLeaderboard(
    filters?: { limit?: number; cohort?: string; module?: string }
): Promise<LeaderboardEntry[]> {
    const params = new URLSearchParams();
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.cohort) params.append('cohort', filters.cohort);
    if (filters?.module) params.append('module', filters.module);

    const response = await fetch(`${API_BASE_URL}/api/v1/insights/leaderboard?${params}`);
    const result = await response.json();
    return result.leaderboard;
}
