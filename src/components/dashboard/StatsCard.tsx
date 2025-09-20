import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  trend?: "up" | "down";
}

export function StatsCard({ title, value, change, changeType, icon: Icon, trend }: StatsCardProps) {
  const changeColor = {
    positive: "text-success",
    negative: "text-destructive",
    neutral: "text-muted-foreground"
  }[changeType];

  const badgeVariant = {
    positive: "default" as const,
    negative: "destructive" as const,
    neutral: "secondary" as const
  }[changeType];

  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:shadow-lg border-card-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <div className="flex items-center gap-2">
              <Badge variant={badgeVariant} className="text-xs px-2 py-1">
                {change}
              </Badge>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary/10 flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            {trend && (
              <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                trend === "up" ? "bg-success" : "bg-destructive"
              }`} />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}