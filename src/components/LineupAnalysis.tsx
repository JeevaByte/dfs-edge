import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, AlertCircle } from "lucide-react";

interface LineupAnalysisProps {
  sport: string;
}

export const LineupAnalysis = ({ sport }: LineupAnalysisProps) => {
  const sampleLineup = {
    name: "Sample Lineup - " + sport,
    score: 87,
    projectedPoints: 145.6,
    salary: 49500,
    recommendations: [
      {
        type: "upgrade",
        message: "Consider upgrading your QB position for better ceiling",
        severity: "medium"
      },
      {
        type: "stack",
        message: "Strong WR-QB stack detected - excellent correlation",
        severity: "positive"
      },
      {
        type: "exposure",
        message: "High ownership on RB1 - consider pivot options",
        severity: "warning"
      }
    ]
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/20">
        <h3 className="text-2xl font-bold mb-4">AI Analysis Results</h3>
        
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="text-center p-4 bg-card/50 rounded-lg border border-border">
            <div className="text-4xl font-bold text-primary mb-2">{sampleLineup.score}</div>
            <div className="text-sm text-muted-foreground">Overall Score</div>
          </div>
          
          <div className="text-center p-4 bg-card/50 rounded-lg border border-border">
            <div className="text-4xl font-bold text-accent mb-2">{sampleLineup.projectedPoints}</div>
            <div className="text-sm text-muted-foreground">Projected Points</div>
          </div>
          
          <div className="text-center p-4 bg-card/50 rounded-lg border border-border">
            <div className="text-4xl font-bold mb-2">${sampleLineup.salary.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Total Salary</div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold mb-3">AI Recommendations</h4>
          
          {sampleLineup.recommendations.map((rec, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-4 bg-card/30 rounded-lg border border-border hover:border-primary/40 transition-colors"
            >
              {rec.severity === "positive" && (
                <TrendingUp className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              )}
              {rec.severity === "warning" && (
                <TrendingDown className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              )}
              {rec.severity === "medium" && (
                <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              )}
              
              <div className="flex-1">
                <p className="text-sm">{rec.message}</p>
              </div>
              
              <Badge 
                variant={rec.severity === "positive" ? "default" : "outline"}
                className={
                  rec.severity === "positive" ? "bg-accent/20 text-accent border-accent/30" :
                  rec.severity === "warning" ? "bg-destructive/20 text-destructive border-destructive/30" :
                  "bg-secondary/20 text-secondary border-secondary/30"
                }
              >
                {rec.type}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h4 className="font-semibold mb-4">Lineup Breakdown</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-3 bg-card/30 rounded-lg">
            <div className="flex items-center gap-3">
              <Badge className="bg-primary/20 text-primary border-primary/30">QB</Badge>
              <span className="font-medium">Patrick Mahomes</span>
              <span className="text-sm text-muted-foreground">KC</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm">$8,500</span>
              <span className="text-sm text-accent">24.5 pts</span>
            </div>
          </div>
          
          <div className="text-center py-4 text-muted-foreground text-sm">
            Import or build a lineup to see detailed analysis
          </div>
        </div>
      </Card>
    </div>
  );
};
