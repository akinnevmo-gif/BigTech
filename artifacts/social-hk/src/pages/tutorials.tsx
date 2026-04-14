import { COURSE_LIBRARY } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, GraduationCap } from "lucide-react";

export default function Tutorials() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16 text-center mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight">Learning Center</h1>
          <p className="text-xl text-muted-foreground">Master new skills with structured tutorials across multiple disciplines, powered by SAS Tech Inc.</p>
        </div>

        {Array.from(new Set(COURSE_LIBRARY.map((course) => course.department))).map((department) => (
          <section key={department} className="mb-24">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-primary/20">
              <h2 className="text-3xl font-display font-bold text-foreground">{department}</h2>
              <span className="text-sm font-semibold text-muted-foreground">
                {COURSE_LIBRARY.filter((course) => course.department === department).length} Courses
              </span>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {COURSE_LIBRARY.filter((course) => course.department === department).map((course) => (
                <Card key={course.title} className="overflow-hidden border-border/50 bg-card hover:border-primary/50 transition-colors rounded-2xl group">
                  <CardHeader className="p-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                    <CardTitle className="text-xl font-display leading-tight group-hover:text-primary transition-colors">{course.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-6 pb-6">
                    <Button asChild variant="outline" className="rounded-full">
                      <a href={course.url} target="_blank" rel="noreferrer">
                        Start Learning <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
