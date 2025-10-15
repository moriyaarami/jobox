import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

/** ProgressBar פנימי כדי שלא נהיה תלויים ברכיב חיצוני */
function ProgressBar({ value = 0 }) {
  return (
    <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
      <div
        className="h-full bg-primary transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
export default function OnBoarding() {
    const [step, setStep] = useState(0);
    const [saving, setSaving] = useState(false);

    const [form,setForm]=useState({
        /* step 1 */
      fullName: "",
    city: "",
    country: "",
    languages: "",
    jobType: "full-time", // full-time | part-time | freelance
    salaryRange: "",
    about: "",
    // צעד 2 – טכנולוגיות/כישורים
    yearsExp: "",
    primaryRole: "",
    techStack: [], // ['React', 'Node.js', ...]
    tools: [],     // ['Docker', 'Jest', ...]
    openTo: [],    // ['Hybrid','Remote','On-site']

    });

    const  steps = useMemo(() => [
    {
      id: "personal",
      title: "פרטים אישיים",
      description: "ספר/י לנו קצת עלייך כדי שנתאים לך הזדמנויות טובות יותר.",
      validate: () => {
        // דרישות מינימליות לדוגמה
        return form.fullName.trim() && form.city.trim();
      },
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-right">
          <div className="md:col-span-2">
            <label className="text-sm font-medium">שם מלא</label>
            <Input
              dir="rtl"
              placeholder="למשל: נועה כהן"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-medium">עיר</label>
            <Input
              dir="rtl"
              placeholder="למשל: תל אביב"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-medium">מדינה</label>
            <Input
              dir="rtl"
              placeholder="ישראל"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-medium">שפות</label>
            <Input
              dir="rtl"
              placeholder="עברית, אנגלית"
              value={form.languages}
              onChange={(e) => setForm({ ...form, languages: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-medium">העדפת תפקיד</label>
            <Input
              dir="rtl"
              placeholder="Frontend, Backend, Fullstack..."
              value={form.primaryRole}
              onChange={(e) => setForm({ ...form, primaryRole: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm font-medium">טווח שכר (ברוטו)</label>
            <Input
              dir="rtl"
              placeholder="למשל: 18K–25K"
              value={form.salaryRange}
              onChange={(e) => setForm({ ...form, salaryRange: e.target.value })}
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">קצת עליי</label>
            <Textarea
              dir="rtl"
              placeholder="ספר/י בקצרה על הניסיון, חוזקות ומה את/ה מחפש/ת..."
              value={form.about}
              onChange={(e) => setForm({ ...form, about: e.target.value })}
            />
          </div>
        </div>
      ),
    },
    {
      id: "tech",
      title: "טכנולוגיות וכישורים",
      description: "בחר/י טכנולוגיות, כלים והעדפות עבודה.",
      validate: () => {
        // לדוגמה: לפחות טכנולוגיה אחת
        return form.techStack.length > 0;
      },
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-right">
            <div>
              <label className="text-sm font-medium">שנות ניסיון</label>
              <Input
                dir="rtl"
                type="number"
                min="0"
                placeholder="למשל: 3"
                value={form.yearsExp}
                onChange={(e) => setForm({ ...form, yearsExp: e.target.value })}
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-medium">Tech Stack עיקרי</label>
              <TagSelector
                options={[
                  "React",
                  "Vue",
                  "Angular",
                  "Node.js",
                  "NestJS",
                  "Express",
                  "Python",
                  "Django",
                  "FastAPI",
                  "Java",
                  "Spring",
                  "C#",
                  ".NET",
                  "Go",
                  "PostgreSQL",
                  "MongoDB",
                  "GraphQL",
                  "TypeScript",
                ]}
                values={form.techStack}
                onChange={(vals) => setForm({ ...form, techStack: vals })}
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-medium">כלים וטכנולוגיות משלימות</label>
              <TagSelector
                options={[
                  "Docker",
                  "Kubernetes",
                  "AWS",
                  "GCP",
                  "Azure",
                  "Terraform",
                  "Jest",
                  "Playwright",
                  "Cypress",
                  "Storybook",
                  "Figma",
                ]}
                values={form.tools}
                onChange={(vals) => setForm({ ...form, tools: vals })}
              />
            </div>

            <div>
              <label className="text-sm font-medium">צורת עבודה מועדפת</label>
              <TagSelector
                options={["Remote", "Hybrid", "On-site"]}
                values={form.openTo}
                onChange={(vals) => setForm({ ...form, openTo: vals })}
                single={false}
              />
            </div>
          </div>
        </div>
      ),
    },
  ], [form]);

  const progress=Math.round(((step+1)/steps.length)*100);
  const canNext=steps[step].validate();

  function next(){
    if(step<steps.length-1) setStep(step+1);
  }

  function prev(){
    if(step>0) setStep(step-1);
  }

  async function finish(){
     if (!steps[step].validate()) return;
    setSaving(true);
    try {
      // כאן מממשים שמירה לשרת. אם עדיין אין API — לשמור בלוקאל סטורג' או בקונטקסט.
      // דוגמת לוקאל סטורג':
      localStorage.setItem("jobox_onboarding", JSON.stringify(form));

      // אחרי שמירה, לנווט לדף הבית:
      window.location.assign("/");
    } finally {
      setSaving(false);
    }
  }


  
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6">
      {/* פס התקדמות עליון */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold text-right">
            {steps[step].title}
            <div className="text-sm text-muted-foreground">{steps[step].description}</div>
          </div>
          <div className="text-sm font-medium">{progress}%</div>
        </div>
        <ProgressBar value={progress} />
        {/* נקודות שלבים */}
        <div className="flex items-center justify-center gap-2">
          {steps.map((s, idx) => (
            <div
              key={s.id}
              className={[
                "h-2 rounded-full transition-all",
                idx === step ? "bg-primary w-10" : idx < step ? "bg-primary/60 w-6" : "bg-muted w-4",
              ].join(" ")}
            />
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 justify-end">
            {steps[step].title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">{steps[step].content}</CardContent>
      </Card>

      {/* כפתורי ניווט */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={prev} disabled={step === 0}>
          <ChevronRight className="ml-1 h-4 w-4" />
          חזרה
        </Button>

        {step < steps.length - 1 ? (
          <Button onClick={next} disabled={!canNext}>
            המשך
            <ChevronLeft className="mr-1 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={finish} disabled={!canNext || saving}>
            סיום
            <Check className="mr-1 h-4 w-4" />
          </Button>
        )}
      </div>

      {/* תצוגת מצב נוכחי (אופציונלי לדיבוג) */}
      {/* <pre className="text-xs bg-muted/40 p-3 rounded-lg overflow-auto">{JSON.stringify(form, null, 2)}</pre> */}
    </div>
  );
}

/** בוחר תגיות עם Badge לחיץ */
function TagSelector({ options, values, onChange, single = false }) {
  function toggle(val) {
    if (single) {
      onChange(values.includes(val) ? [] : [val]);
      return;
    }
    if (values.includes(val)) {
      onChange(values.filter((v) => v !== val));
    } else {
      onChange([...values, val]);
    }
  }
  return (
    <div className="flex flex-wrap gap-2 justify-end">
      {options.map((opt) => {
        const active = values.includes(opt);
        return (
          <button
            type="button"
            key={opt}
            onClick={() => toggle(opt)}
            className={[
              "transition",
              active ? "" : "",
            ].join(" ")}
          >
            <Badge
              className={active ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}
            >
              {opt}
            </Badge>
          </button>
        );
      })}
    </div>
  );

}