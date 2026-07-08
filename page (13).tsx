import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { QualificationTracker } from "@/components/home/qualification-tracker";

export default function RoadToUclPage() {
  return (
    <PageShell title="Road to UCL">
      <Card>
        <CardHeader>
          <CardTitle>Qualification tracker</CardTitle>
        </CardHeader>
        <p className="mb-5 text-sm text-muted">
          Live progress toward the top 10 UCL Championship qualification
          line, combined across both divisions.
        </p>
        <QualificationTracker />
      </Card>
    </PageShell>
  );
}
