import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendData } from "@/types/learning";
import { format, parseISO } from "date-fns";

interface TrendChartProps {
    data: TrendData[];
}

export function TrendChart({ data }: TrendChartProps) {
    const formattedData = data.map((item) => ({
        ...item,
        dateFormatted: format(parseISO(item.date), "MMM dd"),
    }));

    return (
        <Card className="p-6 shadow-card">
            <h3 className="text-lg font-bold text-foreground mb-4">Average Score Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={formattedData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="dateFormatted" stroke="hsl(var(--muted-foreground))" style={{ fontSize: 12 }} />
                    <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: 12 }} domain={[0, 100]} />
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                    <Legend />
                    <Line type="monotone" dataKey="avgScore" name="Avg Score" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ fill: "hsl(var(--primary))", r: 5 }} activeDot={{ r: 7 }} />
                </LineChart>
            </ResponsiveContainer>
        </Card>
    );
}
