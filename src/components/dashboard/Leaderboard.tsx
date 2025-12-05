import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LeaderboardEntry } from "@/services/api";

interface LeaderboardProps {
    data: LeaderboardEntry[];
}

export const Leaderboard = ({ data }: LeaderboardProps) => {
    const getRankIcon = (rank: number) => {
        switch (rank) {
            case 1: return <Trophy className="h-5 w-5 text-yellow-500" />;
            case 2: return <Medal className="h-5 w-5 text-gray-400" />;
            case 3: return <Award className="h-5 w-5 text-amber-600" />;
            default: return null;
        }
    };

    return (
        <Card className="shadow-soft border-2 border-border">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Trophy className="h-6 w-6 text-primary" />
                    <CardTitle className="text-2xl font-black">Top Performers</CardTitle>
                </div>
                <CardDescription>Students ranked by average score, completion rate, and time spent</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-16 text-center">#</TableHead>
                            <TableHead className="w-16"></TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead className="text-center">Completion</TableHead>
                            <TableHead className="text-center">Time (min)</TableHead>
                            <TableHead className="text-center">Activities</TableHead>
                            <TableHead className="text-center w-32">Score</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((entry, index) => (
                            <motion.tr key={entry.studentId} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="group hover:bg-muted/50 transition-colors">
                                <TableCell className="text-center font-bold">{entry.rank}</TableCell>
                                <TableCell>
                                    <div className="relative">
                                        <Avatar className="h-10 w-10">
                                            <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                                {entry.studentName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                                            </AvatarFallback>
                                        </Avatar>
                                        {getRankIcon(entry.rank) && <div className="absolute -top-1 -right-1">{getRankIcon(entry.rank)}</div>}
                                    </div>
                                </TableCell>
                                <TableCell className="font-semibold">
                                    <div>{entry.studentName}<Badge variant="outline" className="ml-2 text-xs">{entry.cohort}</Badge></div>
                                </TableCell>
                                <TableCell className="text-center">{entry.completionRate}%</TableCell>
                                <TableCell className="text-center">{entry.totalTimeSpent}</TableCell>
                                <TableCell className="text-center">{entry.totalActivities}</TableCell>
                                <TableCell className="text-center">
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="text-3xl font-black text-primary bg-primary/10 rounded-lg px-4 py-2 min-w-[80px]">{entry.avgScore}</div>
                                        <div className="text-xs text-muted-foreground font-medium">pts</div>
                                    </div>
                                </TableCell>
                            </motion.tr>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
};
