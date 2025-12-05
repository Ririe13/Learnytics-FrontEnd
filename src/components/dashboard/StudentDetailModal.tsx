import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StudentDetail, MLRecommendation } from "@/types/learning";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Award, Clock, Target, Lightbulb } from "lucide-react";

interface StudentDetailModalProps {
    open: boolean;
    onClose: () => void;
    studentDetail: StudentDetail | null;
    recommendations: MLRecommendation[];
}

const recommendationIcons = { focus: Target, practice: Award, review: Lightbulb };

export function StudentDetailModal({ open, onClose, studentDetail, recommendations }: StudentDetailModalProps) {
    if (!studentDetail) return null;

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                <DialogHeader><DialogTitle className="text-2xl">Student Details</DialogTitle></DialogHeader>
                <div className="space-y-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-xl font-bold text-foreground">{studentDetail.studentName}</h3>
                            <p className="text-sm text-muted-foreground">ID: {studentDetail.studentId}</p>
                            <Badge variant="outline" className="mt-2">{studentDetail.cohort}</Badge>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-bold text-primary-foreground">{studentDetail.avgScore}</div>
                            <p className="text-xs text-muted-foreground">Average Score</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Card className="p-4"><div className="flex items-center gap-3"><Target className="h-8 w-8 text-secondary-foreground" /><div><p className="text-sm text-muted-foreground">Completion Rate</p><p className="text-2xl font-bold">{Math.round(studentDetail.completionRate * 100)}%</p></div></div></Card>
                        <Card className="p-4"><div className="flex items-center gap-3"><Clock className="h-8 w-8 text-accent-foreground" /><div><p className="text-sm text-muted-foreground">Total Time</p><p className="text-2xl font-bold">{studentDetail.totalTimeSpent} min</p></div></div></Card>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Module Performance</h4>
                        <div className="space-y-2">
                            {studentDetail.moduleScores.map((module, index) => (
                                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                                    <div className="flex items-center gap-3">
                                        <Badge variant={module.completed ? "default" : "secondary"} className="w-24">{module.completed ? "Completed" : "Ongoing"}</Badge>
                                        <span className="text-sm">{module.module}</span>
                                    </div>
                                    <span className={`text-lg font-bold ${module.score >= 80 ? "text-secondary-foreground" : module.score >= 60 ? "text-foreground" : "text-destructive"}`}>{module.score}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    {recommendations.length > 0 && (
                        <div>
                            <h4 className="text-lg font-semibold mb-3">AI Recommendations</h4>
                            <div className="space-y-2">
                                {recommendations.map((rec, index) => {
                                    const Icon = recommendationIcons[rec.type];
                                    return (
                                        <Card key={index} className="p-4">
                                            <div className="flex items-start gap-3">
                                                <Icon className="h-5 w-5 text-primary-foreground mt-0.5" />
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <Badge variant="outline" className="capitalize">{rec.type}</Badge>
                                                        <span className="font-semibold text-sm">{rec.module}</span>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">{rec.reason}</p>
                                                </div>
                                            </div>
                                        </Card>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
