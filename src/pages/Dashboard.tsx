import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Plus, TrendingUp } from "lucide-react";
import { LineupBuilder } from "@/components/LineupBuilder";
import { LineupAnalysis } from "@/components/LineupAnalysis";

const Dashboard = () => {
  const [selectedSport, setSelectedSport] = useState("NFL");
  const [showBuilder, setShowBuilder] = useState(false);

  const sports = ["NFL", "NBA", "MLB", "PGA", "MMA", "NHL"];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold">LineupIQ</h1>
            </div>
            <Button variant="outline" onClick={() => window.location.href = "/"}>
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
          <p className="text-muted-foreground">Build and analyze your DFS lineups with AI-powered insights</p>
        </div>

        <div className="grid gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/20">
            <h3 className="text-lg font-semibold mb-4">Select Sport</h3>
            <div className="flex flex-wrap gap-3">
              {sports.map((sport) => (
                <Button
                  key={sport}
                  variant={selectedSport === sport ? "default" : "outline"}
                  onClick={() => setSelectedSport(sport)}
                  className="min-w-[80px]"
                >
                  {sport}
                </Button>
              ))}
            </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-6 hover:border-primary/40 transition-all cursor-pointer group">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Import Lineup</h3>
                  <p className="text-sm text-muted-foreground">Upload CSV from DraftKings, FanDuel, etc.</p>
                </div>
              </div>
              <Button className="w-full" variant="outline">
                Upload CSV
              </Button>
            </Card>

            <Card className="p-6 hover:border-secondary/40 transition-all cursor-pointer group" onClick={() => setShowBuilder(true)}>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                  <Plus className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Build New Lineup</h3>
                  <p className="text-sm text-muted-foreground">Create a lineup from scratch</p>
                </div>
              </div>
              <Button className="w-full" style={{ background: 'hsl(var(--gradient-primary))' }}>
                Start Building
              </Button>
            </Card>
          </div>
        </div>

        {showBuilder ? (
          <LineupBuilder sport={selectedSport} />
        ) : (
          <LineupAnalysis sport={selectedSport} />
        )}
      </main>
    </div>
  );
};

export default Dashboard;