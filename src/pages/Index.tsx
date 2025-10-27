import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Zap, Brain, BarChart3, Users, Shield } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold">LineupIQ</h1>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => window.location.href = "/auth"}>
                Sign In
              </Button>
              <Button 
                style={{ background: 'hsl(var(--gradient-primary))' }}
                onClick={() => window.location.href = "/auth"}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section 
        className="relative py-24 md:py-32 overflow-hidden"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">AI-Powered DFS Analysis</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Dominate Daily Fantasy Sports with{" "}
              <span className="bg-clip-text text-transparent" style={{ 
                backgroundImage: 'var(--gradient-primary)' 
              }}>
                AI Intelligence
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Import lineups, get instant AI-powered grading, and receive actionable insights to maximize your DFS winning potential across NFL, NBA, MLB, and more.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8"
                style={{ background: 'hsl(var(--gradient-primary))' }}
                onClick={() => window.location.href = "/dashboard"}
              >
                Start Analyzing
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 border-primary/40 hover:bg-primary/10"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why LineupIQ?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built for DFS players who want smarter decisions, not just more data
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/20 hover:border-primary/40 transition-all">
              <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                <Brain className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI-Powered Insights</h3>
              <p className="text-muted-foreground">
                Advanced machine learning analyzes thousands of data points to grade your lineup and suggest optimizations
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-secondary/20 hover:border-secondary/40 transition-all">
              <div className="p-3 rounded-lg bg-secondary/10 w-fit mb-4">
                <BarChart3 className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Multi-Sport Support</h3>
              <p className="text-muted-foreground">
                Comprehensive coverage across NFL, NBA, MLB, PGA, MMA, and NHL with sport-specific strategies
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-accent/20 hover:border-accent/40 transition-all">
              <div className="p-3 rounded-lg bg-accent/10 w-fit mb-4">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Import CSV, get instant analysis. No complex setup or manual data entry required
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Trusted by DFS Players</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">87%</div>
                <div className="text-muted-foreground">Win Rate Improvement</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-secondary mb-2">10k+</div>
                <div className="text-muted-foreground">Lineups Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-accent mb-2">5min</div>
                <div className="text-muted-foreground">Average Analysis Time</div>
              </div>
            </div>
            
            <Button 
              size="lg"
              className="text-lg px-8"
              style={{ background: 'hsl(var(--gradient-primary))' }}
              onClick={() => window.location.href = "/auth"}
            >
              Join Now - Free Trial
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 bg-card/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-primary" />
              <span className="font-semibold">LineupIQ</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2025 LineupIQ. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
