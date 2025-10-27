import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2 } from "lucide-react";

interface LineupBuilderProps {
  sport: string;
}

export const LineupBuilder = ({ sport }: LineupBuilderProps) => {
  const positions = sport === "NFL" 
    ? ["QB", "RB", "RB", "WR", "WR", "WR", "TE", "FLEX", "DST"]
    : sport === "NBA"
    ? ["PG", "SG", "SF", "PF", "C", "G", "F", "UTIL"]
    : ["P", "C", "1B", "2B", "3B", "SS", "OF", "OF", "OF"];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">Build Your Lineup - {sport}</h3>
        <Button style={{ background: 'hsl(var(--gradient-primary))' }}>
          Analyze Lineup
        </Button>
      </div>

      <div className="space-y-4">
        {positions.map((position, index) => (
          <div key={index} className="grid md:grid-cols-[100px_1fr_120px_100px_100px_50px] gap-4 items-end">
            <div>
              <Label className="text-xs text-muted-foreground">Position</Label>
              <div className="h-10 flex items-center justify-center bg-primary/10 rounded-md font-bold text-primary">
                {position}
              </div>
            </div>
            
            <div>
              <Label htmlFor={`player-${index}`} className="text-xs text-muted-foreground">Player Name</Label>
              <Input 
                id={`player-${index}`}
                placeholder="Search player..."
                className="bg-card/50"
              />
            </div>

            <div>
              <Label htmlFor={`salary-${index}`} className="text-xs text-muted-foreground">Salary</Label>
              <Input 
                id={`salary-${index}`}
                type="number"
                placeholder="$0"
                className="bg-card/50"
              />
            </div>

            <div>
              <Label htmlFor={`proj-${index}`} className="text-xs text-muted-foreground">Proj Pts</Label>
              <Input 
                id={`proj-${index}`}
                type="number"
                placeholder="0.0"
                className="bg-card/50"
              />
            </div>

            <div>
              <Label className="text-xs text-muted-foreground">Team</Label>
              <Input 
                placeholder="Team"
                className="bg-card/50"
              />
            </div>

            <Button 
              variant="ghost" 
              size="icon"
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex gap-8">
            <div>
              <span className="text-muted-foreground">Total Salary:</span>
              <span className="ml-2 font-bold">$0 / $50,000</span>
            </div>
            <div>
              <span className="text-muted-foreground">Projected Points:</span>
              <span className="ml-2 font-bold text-accent">0.0</span>
            </div>
          </div>
          <Button variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Save Lineup
          </Button>
        </div>
      </div>
    </Card>
  );
};
