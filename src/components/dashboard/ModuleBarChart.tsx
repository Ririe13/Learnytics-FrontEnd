import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";
import { ModulePerformance } from "@/types/learning";

interface ModuleBarChartProps {
    data: ModulePerformance[];
}

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];

export function ModuleBarChart({ data }: ModuleBarChartProps) {
    return (
        <Card className="p-6 shadow-card">
            <h3 className="text-lg font-bold text-foreground mb-4">Module Performance Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="module" stroke="hsl(var(--muted-foreground))" style={{ fontSize: 11 }} angle={-15} textAnchor="end" height={80} />
                    <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: 12 }} domain={[0, 100]} />
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                    <Legend />
                    <Bar dataKey="avgScore" name="Avg Score" radius={[8, 8, 0, 0]}>
                        {data.map((_, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </Card>
    );
}
