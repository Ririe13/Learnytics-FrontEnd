import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, TrendingUp, Target, Clock, Loader2 } from "lucide-react";
import { useDashboardStore } from "@/store/dashboardStore";
import { getInsightSummary, getRecords, getStudentDetail, getMLRecommendations, getLeaderboard, LeaderboardEntry } from "@/services/api";
import { InsightSummary, StudentRecord, StudentDetail, MLRecommendation } from "@/types/learning";
import { KPICard } from "@/components/dashboard/KPICard";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { ModuleBarChart } from "@/components/dashboard/ModuleBarChart";
import { CompletionDonut } from "@/components/dashboard/CompletionDonut";
import { ScoreTimeScatter } from "@/components/dashboard/ScoreTimeScatter";
import { FilterPanel } from "@/components/dashboard/FilterPanel";
import { DataTable } from "@/components/dashboard/DataTable";
import { StudentDetailModal } from "@/components/dashboard/StudentDetailModal";
import { Leaderboard } from "@/components/dashboard/Leaderboard";
import { AppNavbar } from "@/components/AppNavbar";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
    const { filters } = useDashboardStore();
    const { toast } = useToast();
    const [insights, setInsights] = useState<InsightSummary | null>(null);
    const [records, setRecords] = useState<StudentRecord[]>([]);
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedStudent, setSelectedStudent] = useState<StudentDetail | null>(null);
    const [recommendations, setRecommendations] = useState<MLRecommendation[]>([]);
    const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [insightsData, recordsData, leaderboardData] = await Promise.all([
                    getInsightSummary(filters),
                    getRecords({ ...filters, limit: 100 }),
                    getLeaderboard({ limit: 10, cohort: filters.cohort, module: filters.module }),
                ]);
                setInsights(insightsData);
                setRecords(recordsData);
                setLeaderboard(leaderboardData);
            } catch (error) {
                console.error("Error fetching data:", error);
                toast({
                    title: "Error",
                    description: "Failed to load dashboard data",
                    variant: "destructive",
                });
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [filters, toast]);

    const handleViewStudentDetails = async (studentId: string) => {
        try {
            const [detail, recs] = await Promise.all([
                getStudentDetail(studentId),
                getMLRecommendations(studentId),
            ]);
            setSelectedStudent(detail);
            setRecommendations(recs);
            setModalOpen(true);
        } catch {
            toast({
                title: "Error",
                description: "Failed to load student details",
                variant: "destructive",
            });
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (!insights) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <p className="text-muted-foreground">No data available</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <AppNavbar />

            <motion.header
                className="card-gradient shadow-soft border-b-2 border-border"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="container mx-auto px-4 py-12 text-center">
                    <motion.h1
                        className="text-5xl font-black text-foreground mb-3"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
                    >
                        Learning Insight Dashboard
                    </motion.h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Visualize student learning progress with interactive charts, KPIs, and AI-powered recommendations
                    </p>
                </div>
            </motion.header>

            <main className="container mx-auto px-4 py-8 space-y-8">
                <FilterPanel />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <KPICard title="Total Students" value={insights.kpi.totalStudents} icon={Users} index={0} />
                    <KPICard title="Average Score" value={insights.kpi.avgScore} subtitle="Out of 100" icon={TrendingUp} trend={insights.kpi.avgScore >= 75 ? "up" : "neutral"} index={1} />
                    <KPICard title="Completion Rate" value={`${Math.round(insights.kpi.completionRate * 100)}%`} icon={Target} trend={insights.kpi.completionRate >= 0.8 ? "up" : "neutral"} index={2} />
                    <KPICard title="Avg Study Time" value={`${insights.kpi.avgTimeSpent} min`} icon={Clock} index={3} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <TrendChart data={insights.trend} />
                    <ModuleBarChart data={insights.modulePerformance} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <CompletionDonut data={insights.completionStatus} />
                    <ScoreTimeScatter data={insights.scoreTimeCorrelation} />
                </div>

                <Leaderboard data={leaderboard} />
                <DataTable data={records} onViewDetails={handleViewStudentDetails} />
            </main>

            <StudentDetailModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                studentDetail={selectedStudent}
                recommendations={recommendations}
            />
        </div>
    );
};

export default Index;
