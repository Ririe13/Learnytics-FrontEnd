// src/components/dashboard/Leaderboard.tsx

import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, Award, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LeaderboardEntry } from "@/services/api";

interface LeaderboardProps {
  data: LeaderboardEntry[];
  onViewDetails?: (studentId: string) => void;
}

const ITEMS_PER_PAGE = 10;

export const Leaderboard = ({ data, onViewDetails }: LeaderboardProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedData = data.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return null;
    }
  };

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <Card className="shadow-soft border-2 border-border">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-primary" />
          <CardTitle className="text-2xl font-black">Insight Performers</CardTitle>
        </div>
        <CardDescription>All students ranked by average score, completion rate, and time spent</CardDescription>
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
              <TableHead className="text-center w-24">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((entry, index) => (
              <motion.tr
                key={entry.studentId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group hover:bg-muted/50 transition-colors"
              >
                <TableCell className="text-center font-bold">
                  {entry.rank}
                </TableCell>
                <TableCell>
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">
                        {entry.studentName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    {getRankIcon(entry.rank) && (
                      <div className="absolute -top-1 -right-1">
                        {getRankIcon(entry.rank)}
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell className="font-semibold">
                  <div>
                    {entry.studentName}
                    <Badge variant="outline" className="ml-2 text-xs">
                      {entry.cohort}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  {entry.completionRate}%
                </TableCell>
                <TableCell className="text-center">
                  {entry.totalTimeSpent}
                </TableCell>
                <TableCell className="text-center">
                  {entry.totalActivities}
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex flex-col items-center gap-1">
                    <div className="text-3xl font-black text-primary bg-primary/10 rounded-lg px-4 py-2 min-w-[80px]">
                      {entry.avgScore}
                    </div>
                    <div className="text-xs text-muted-foreground font-medium">
                      pts
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewDetails?.(entry.studentId)}
                    className="hover:bg-primary/10"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, data.length)} of {data.length} students
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevious}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <span className="text-sm text-muted-foreground px-2">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNext}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
