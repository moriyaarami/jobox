import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { CheckCircle, User, Briefcase, Users, Building, Sparkles } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Routes } from '@/lib/routes';
import { addUniqueItem, onboardingStepError } from '@/lib/onboardingValidation';

export default function OnboardingWizard() {

  const { user, updateProfile } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  // Signup passes only the account type + email; the password is never
  // carried through navigation state or logged.
  const { usertype: stateUserType } = location.state || {};
  const usertype = stateUserType === 'employer' || user?.type === 'employer'
    ? 'employer'
    : 'seeker';
  const [newSkill, setNewSkill] = useState("");
  // למעלה, בהגדרות ה-state
  const [newPosition, setNewPosition] = useState("");
  const [newBenefit, setNewBenefit] = useState("");

  const [error, setError] = useState("");

  const [step, setStep] = useState(0);
  const [employerProfile, setEmployerProfile] = useState({
    companyInfo: {
      companyName: "",
      companyRole: "",
      location: "",
      field: "",
      companySize: "",
      about: "",
    },
    recruiting: {
      positions: [], // כמה תפקידים מגויסים
      candidateQualities: "",
      benefits: [], // רשימת הטבות
    },
  });


  const [userProfile, setUserProfile] = useState({
    personalInfo: {
      fullName: user?.name || "",
      role: "",
      location: "",
      salaryExpectation: "",
      about: "",
    },
    experience: {
      hasExperience: false,
      jobs: [
        {
          title: "",
          company: "",
          period: "",
          description: "",
        },
      ],
    },
    skillsAndPreferences: {
      skills: [], // לדוגמה: ["React", "Node.js", "MongoDB"]
      languages: [], // לדוגמה: ["עברית", "אנגלית"]
      jobType: "", // "משרה מלאה" / "פרילנס" / ...
      availability: "", // "מיידית" / "בעוד שבועיים" / ...
    },
  });

  const steps =
    usertype === "employer"
      ? [
        { title: "מידע כללי", description: "ספר לנו על החברה שלך" },
        { title: "גיוס והעדפות", description: "מה אתם מחפשים במועמדים?" },
        { title: "סיום", description: "מוכן להתחיל לגייס!" },
      ]
      : [
        { title: "בואו נכיר!", description: "ספר לנו קצת על עצמך" },
        { title: "ניסיון תעסוקתי", description: "מה עשית עד היום?" },
        { title: "כישורים והעדפות", description: "מה היית רוצה למצוא?" },
        { title: "סיום", description: "מוכן להתחיל!" },
      ];


  const headingRef = useRef(null);
  useEffect(() => {
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const currentStep = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  const nextStep = () => {
    // Flush anything typed into an add-item field but not yet added, so
    // Enter-less text is never lost when moving on.
    if (usertype === 'employer' && step === 1 && (newPosition.trim() || newBenefit.trim())) {
      setEmployerProfile((prev) => ({
        ...prev,
        recruiting: {
          ...prev.recruiting,
          positions: addUniqueItem(prev.recruiting.positions, newPosition),
          benefits: addUniqueItem(prev.recruiting.benefits, newBenefit),
        },
      }));
      setNewPosition('');
      setNewBenefit('');
      // Validation below reads the pre-flush state; ask for one more tap
      // only if those fields were the missing ones.
      const flushed = {
        ...employerProfile,
        recruiting: {
          ...employerProfile.recruiting,
          positions: addUniqueItem(employerProfile.recruiting.positions, newPosition),
          benefits: addUniqueItem(employerProfile.recruiting.benefits, newBenefit),
        },
      };
      const flushedError = onboardingStepError(usertype, step, flushed);
      if (flushedError) { setError(flushedError); return; }
      setError('');
      setStep((prev) => prev + 1);
      return;
    }
    if (usertype === 'seeker' && step === 2 && newSkill.trim()) {
      setUserProfile((prev) => ({
        ...prev,
        skillsAndPreferences: {
          ...prev.skillsAndPreferences,
          skills: addUniqueItem(prev.skillsAndPreferences.skills, newSkill),
        },
      }));
      setNewSkill('');
      const flushed = {
        ...userProfile,
        skillsAndPreferences: {
          ...userProfile.skillsAndPreferences,
          skills: addUniqueItem(userProfile.skillsAndPreferences.skills, newSkill),
        },
      };
      const flushedError = onboardingStepError(usertype, step, flushed);
      if (flushedError) { setError(flushedError); return; }
      setError('');
      setStep((prev) => prev + 1);
      return;
    }

    const profile = usertype === 'employer' ? employerProfile : userProfile;
    const validationError = onboardingStepError(usertype, step, profile);
    if (validationError) {
      // Named fields, stays until fixed — no 3-second vanishing act.
      setError(validationError);
      return;
    }
    setError('');
    setStep((prev) => prev + 1);
  }

  const prevStep = () => {
    setError('');
    if (step > 0) setStep(step - 1);
  }

  // The error banner must not linger after the missing field is filled:
  // re-validate the current step on every edit while an error is shown,
  // so it clears (or narrows to what is still missing) immediately.
  useEffect(() => {
    if (!error) return;
    const profile = usertype === 'employer' ? employerProfile : userProfile;
    setError(onboardingStepError(usertype, step, profile) || '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile, employerProfile]);

  const handleChange = (section, e) => {
    const { name, value } = e.target;

    setUserProfile((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: value,
      },
    }));
  };

  const handleFinish = async () => {
    // Persist the onboarding profile on the account (registry + session) so
    // it survives logout/login, instead of discarding it.
    if (user) {
      if (usertype === 'employer') {
        await updateProfile({
          company: {
            name: employerProfile.companyInfo.companyName,
            size: employerProfile.companyInfo.companySize,
            industry: employerProfile.companyInfo.field,
            ...employerProfile.companyInfo,
            recruiting: employerProfile.recruiting,
          },
        });
      } else {
        await updateProfile({
          name: userProfile.personalInfo.fullName || user.name,
          profile: {
            title: userProfile.personalInfo.role,
            location: userProfile.personalInfo.location,
            skills: userProfile.skillsAndPreferences.skills,
            ...userProfile.personalInfo,
            experience: userProfile.experience,
            skillsAndPreferences: userProfile.skillsAndPreferences,
          },
        });
      }
      navigate(Routes.home, { replace: true });
    } else {
      navigate(Routes.login, { replace: true });
    }
  }


  return (
    <div
      className="min-h-screen flex items-start sm:items-center justify-center overflow-x-clip bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-3 sm:p-4"
      dir="rtl"
    >
      <div className="w-full max-w-2xl">
        {/* פס התקדמות */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2 text-sm">
            <span>שלב {step + 1} מתוך {steps.length}</span>
            <span>{Math.round(progress)}% הושלם</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
        <AnimatePresence mode='wait'>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {/* כרטיס */}
            <Card className="shadow-xl border-none bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
              <CardHeader className="text-center pb-4">
                <CardTitle ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none">{currentStep.title}</CardTitle>
                <p className="text-muted-foreground">{currentStep.description}</p>
              </CardHeader>
              {error && (
                <p role="alert" className="mx-4 mt-2 rounded-lg bg-red-50 px-3 py-2 text-center text-sm font-medium text-red-700">{error}</p>
              )}
              <CardContent>
                {usertype === "seeker" && (<>
                  {step === 0 && (
                    <form className="space-y-5">
                      <div>
                        <Label htmlFor="fullName">שם מלא</Label>
                        <Input
                          id="fullName"
                          name="fullName"
                          placeholder="הקלד/י את שמך"
                          autoComplete="name"
                          enterKeyHint="next"
                          value={userProfile.personalInfo.fullName}
                          onChange={(e) => handleChange("personalInfo", e)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="role">תפקיד</Label>
                        <Input
                          id="role"
                          name="role"
                          placeholder="הקלד/י את תפקידך"
                          value={userProfile.personalInfo.role}
                          onChange={(e) => handleChange("personalInfo", e)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="location">עיר מגורים</Label>
                        <Input
                          id="location"
                          name="location"
                          placeholder="הקלד/י את עיר מגוריך"
                          autoComplete="address-level2"
                          enterKeyHint="next"
                          value={userProfile.personalInfo.location}
                          onChange={(e) => handleChange("personalInfo", e)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="salaryExpectation">ציפיות שכר</Label>
                        <Select value={userProfile.personalInfo.salaryExpectation} onValueChange={(value) =>
                          setUserProfile((prev) => ({
                            ...prev,
                            personalInfo: {
                              ...prev.personalInfo,
                              salaryExpectation: value,
                            },
                          }))
                        }>
                          <SelectTrigger className="text-right">
                            <SelectValue placeholder="בחר טווח שכר" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10000-15000">₪10,000-15,000</SelectItem>
                            <SelectItem value="15000-20000">₪15,000-20,000</SelectItem>
                            <SelectItem value="20000-25000">₪20,000-25,000</SelectItem>
                            <SelectItem value="25000-30000">₪25,000-30,000</SelectItem>
                            <SelectItem value="30000+">₪30,000+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="about">אודות</Label>
                        <Textarea
                          id="about"
                          name="about"
                          placeholder="הקלד/י טקסט אודותיך"
                          value={userProfile.personalInfo.about}
                          onChange={(e) => handleChange("personalInfo", e)}
                        />
                      </div>
                    </form>
                  )}
                  {/* שאר השלבים (placeholder) */}
                  {step === 1 && (
                    <div className="space-y-6">
                      {/* שאלת ניסיון */}
                      <div className="flex items-center gap-4">
                        <Label>יש לך ניסיון תעסוקתי?</Label>
                        <input
                          type="checkbox"
                          className="size-6 shrink-0 accent-primary"
                          checked={userProfile.experience.hasExperience}
                          onChange={(e) =>
                            setUserProfile((prev) => ({
                              ...prev,
                              experience: { ...prev.experience, hasExperience: e.target.checked }
                            }))
                          }
                        />
                      </div>

                      {/* רשימת מקומות עבודה */}
                      {userProfile.experience.hasExperience &&
                        userProfile.experience.jobs.map((job, index) => (
                          <div key={index} className="border rounded p-4 space-y-4 relative">
                            <div className="absolute top-2 left-2">
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => {
                                  const newJobs = userProfile.experience.jobs.filter(
                                    (_, i) => i !== index
                                  );
                                  setUserProfile((prev) => ({
                                    ...prev,
                                    experience: { ...prev.experience, jobs: newJobs }
                                  }));
                                }}
                              >
                                ✕
                              </Button>
                            </div>

                            <div>
                              <Label htmlFor={`title-${index}`}>תפקיד</Label>
                              <Input
                                id={`title-${index}`}
                                value={job.title}
                                onChange={(e) => {
                                  const newJobs = [...userProfile.experience.jobs];
                                  newJobs[index].title = e.target.value;
                                  setUserProfile((prev) => ({
                                    ...prev,
                                    experience: { ...prev.experience, jobs: newJobs }
                                  }));
                                }}
                              />
                            </div>

                            <div>
                              <Label htmlFor={`company-${index}`}>חברה</Label>
                              <Input
                                id={`company-${index}`}
                                value={job.company}
                                onChange={(e) => {
                                  const newJobs = [...userProfile.experience.jobs];
                                  newJobs[index].company = e.target.value;
                                  setUserProfile((prev) => ({
                                    ...prev,
                                    experience: { ...prev.experience, jobs: newJobs }
                                  }));
                                }}
                              />
                            </div>

                            <div>
                              <Label htmlFor={`period-${index}`}>תקופה</Label>
                              <Input
                                id={`period-${index}`}
                                value={job.period}
                                onChange={(e) => {
                                  const newJobs = [...userProfile.experience.jobs];
                                  newJobs[index].period = e.target.value;
                                  setUserProfile((prev) => ({
                                    ...prev,
                                    experience: { ...prev.experience, jobs: newJobs }
                                  }));
                                }}
                              />
                            </div>

                            <div>
                              <Label htmlFor={`description-${index}`}>תיאור</Label>
                              <Textarea
                                id={`description-${index}`}
                                value={job.description}
                                onChange={(e) => {
                                  const newJobs = [...userProfile.experience.jobs];
                                  newJobs[index].description = e.target.value;
                                  setUserProfile((prev) => ({
                                    ...prev,
                                    experience: { ...prev.experience, jobs: newJobs }
                                  }));
                                }}
                              />
                            </div>
                          </div>
                        ))}

                      {/* כפתור להוספת ניסיון נוסף */}
                      {userProfile.experience.hasExperience && (
                        <Button
                          type="button"
                          onClick={() => {
                            setUserProfile((prev) => ({
                              ...prev,
                              experience: {
                                ...prev.experience,
                                jobs: [
                                  ...prev.experience.jobs,
                                  { title: "", company: "", period: "", description: "" }
                                ]
                              }
                            }));
                          }}
                        >
                          הוסף ניסיון נוסף
                        </Button>
                      )}
                    </div>

                  )}
                  {step === 2 && (
                    <div className="space-y-6">
                      {/* כישורים */}
                      <div>
                        <Label>כישורים / טכנולוגיות</Label>
                        <div className="flex items-center gap-2 mt-2">
                          <Input
                            type="text"
                            placeholder="הקלד טכנולוגיה (למשל React)"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && newSkill.trim() !== "") {
                                e.preventDefault();
                                if (!userProfile.skillsAndPreferences.skills.includes(newSkill.trim())) {
                                  setUserProfile((prev) => ({
                                    ...prev,
                                    skillsAndPreferences: {
                                      ...prev.skillsAndPreferences,
                                      skills: [
                                        ...prev.skillsAndPreferences.skills,
                                        newSkill.trim(),
                                      ],
                                    },
                                  }));
                                }
                                setNewSkill("");
                              }
                            }}
                            className="w-full"
                          />
                          <Button
                            type="button"
                            onClick={() => {
                              if (newSkill.trim() !== "" && !userProfile.skillsAndPreferences.skills.includes(newSkill.trim())) {
                                setUserProfile((prev) => ({
                                  ...prev,
                                  skillsAndPreferences: {
                                    ...prev.skillsAndPreferences,
                                    skills: [
                                      ...prev.skillsAndPreferences.skills,
                                      newSkill.trim(),
                                    ],
                                  },
                                }));
                                setNewSkill("");
                              }
                            }}
                          >
                            הוסף
                          </Button>
                        </div>

                        {/* הצגת הכישורים שהוזנו */}
                        <div className="flex flex-wrap gap-2 mt-3">
                          {userProfile.skillsAndPreferences.skills.map((skill, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
                            >
                              <span>{skill}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  const newSkills = userProfile.skillsAndPreferences.skills.filter(
                                    (_, i) => i !== index
                                  );
                                  setUserProfile((prev) => ({
                                    ...prev,
                                    skillsAndPreferences: {
                                      ...prev.skillsAndPreferences,
                                      skills: newSkills,
                                    },
                                  }));
                                }}
                                aria-label={`הסרת ${skill}`}
                                className="-my-2 flex size-[44px] items-center justify-center text-red-600 hover:text-red-700"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>


                      {/* שפות */}
                      <div>
                        <Label>שפות</Label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {["עברית", "אנגלית", "ערבית", "רוסית", "צרפתית"].map((lang) => (
                            <Button
                              key={lang}
                              type="button"
                              aria-pressed={userProfile.skillsAndPreferences.languages.includes(lang)}
                              variant={userProfile.skillsAndPreferences.languages.includes(lang) ? "default" : "outline"}
                              onClick={() => {
                                const newLangs = userProfile.skillsAndPreferences.languages.includes(lang)
                                  ? userProfile.skillsAndPreferences.languages.filter((l) => l !== lang)
                                  : [...userProfile.skillsAndPreferences.languages, lang];
                                setUserProfile((prev) => ({
                                  ...prev,
                                  skillsAndPreferences: {
                                    ...prev.skillsAndPreferences,
                                    languages: newLangs,
                                  },
                                }));
                              }}
                            >
                              {lang}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* סוג משרה */}
                      <div>
                        <Label>סוג משרה</Label>
                        <div className="flex flex-wrap gap-3 mt-2">
                          {["מלאה", "חלקית", "פרילנס", "היברידית", "מהבית"].map((type) => (
                            <Button
                              key={type}
                              type="button"
                              aria-pressed={userProfile.skillsAndPreferences.jobType === type}
                              variant={userProfile.skillsAndPreferences.jobType === type ? "default" : "outline"}
                              onClick={() =>
                                setUserProfile((prev) => ({
                                  ...prev,
                                  skillsAndPreferences: { ...prev.skillsAndPreferences, jobType: type },
                                }))
                              }
                            >
                              {type}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* זמינות */}
                      <div>
                        <Label htmlFor="availability">זמינות</Label>
                        <Select
                          value={userProfile.skillsAndPreferences.availability}
                          onValueChange={(value) =>
                            setUserProfile((prev) => ({
                              ...prev,
                              skillsAndPreferences: { ...prev.skillsAndPreferences, availability: value },
                            }))
                          }
                        >
                          <SelectTrigger className="text-right">
                            <SelectValue placeholder="בחירת זמינות" />
                          </SelectTrigger>
                          {/* Opens upward so it never covers the Prev/Next footer. */}
                          <SelectContent side="top">
                            <SelectItem value="מיידית">מיידית</SelectItem>
                            <SelectItem value="שבוע">בעוד שבוע</SelectItem>
                            <SelectItem value="שבועיים">בעוד שבועיים</SelectItem>
                            <SelectItem value="חודש">בעוד חודש</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                  )}
                  {step === 3 && (
                    <p className="text-center text-gray-600 dark:text-gray-300">
                      תודה! הפרופיל שלך כמעט מוכן 🎉
                    </p>
                  )}
                </>)}

                {usertype === "employer" && (
                  <>
                    {step === 0 && (
                      <form className="space-y-5">
                        <div>
                          <Label>שם החברה</Label>
                          <Input
                            name="companyName"
                            placeholder="הקלד שם חברה"
                            autoComplete="organization"
                            enterKeyHint="next"
                            value={employerProfile.companyInfo.companyName}
                            onChange={(e) => {


                              setEmployerProfile((prev) => ({
                                ...prev,
                                companyInfo: { ...prev.companyInfo, companyName: e.target.value },
                              }))
                            }
                            }
                          />
                        </div>

                        <div>
                          <Label>תפקיד בחברה</Label>
                          <Input
                            name="companyRole"
                            placeholder="הקלד תפקידך בחברה"
                            value={employerProfile.companyInfo.companyRole}
                            onChange={(e) =>
                              setEmployerProfile((prev) => ({
                                ...prev,
                                companyInfo: { ...prev.companyInfo, companyRole: e.target.value },
                              }))
                            }
                          />
                        </div>

                        <div>
                          <Label>מיקום</Label>
                          <Input
                            name="location"
                            placeholder="מיקום החברה"
                            value={employerProfile.companyInfo.location}
                            onChange={(e) =>
                              setEmployerProfile((prev) => ({
                                ...prev,
                                companyInfo: { ...prev.companyInfo, location: e.target.value },
                              }))
                            }
                          />
                        </div>

                        <div>
                          <Label>תחום פעילות</Label>
                          <Input
                            name="field"
                            placeholder="למשל: הייטק, שיווק, עיצוב..."
                            value={employerProfile.companyInfo.field}
                            onChange={(e) =>
                              setEmployerProfile((prev) => ({
                                ...prev,
                                companyInfo: { ...prev.companyInfo, field: e.target.value },
                              }))
                            }
                          />
                        </div>

                        <div>
                          <Label>גודל החברה</Label>
                          <Select
                            value={employerProfile.companyInfo.companySize}
                            onValueChange={(value) => {

                              setEmployerProfile((prev) => ({
                                ...prev,
                                companyInfo: { ...prev.companyInfo, companySize: value },
                              }))
                            }
                            }
                          >
                            <SelectTrigger className="text-right">
                              <SelectValue placeholder="בחר גודל חברה" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-10">1-10 עובדים</SelectItem>
                              <SelectItem value="11-50">11-50 עובדים</SelectItem>
                              <SelectItem value="51-200">51-200 עובדים</SelectItem>
                              <SelectItem value="200+">200+ עובדים</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>תיאור החברה</Label>
                          <Textarea
                            placeholder="ספר בקצרה על החברה שלכם"
                            value={employerProfile.companyInfo.about}
                            onChange={(e) =>
                              setEmployerProfile((prev) => ({
                                ...prev,
                                companyInfo: { ...prev.companyInfo, about: e.target.value },
                              }))
                            }
                          />
                        </div>
                      </form>
                    )}

                    {step === 1 && (
                      <div className="space-y-6">
                        {/* תפקידים מגויסים */}
                        <div>
                          <Label>תפקידים מגויסים</Label>
                          <div className="flex gap-2 mt-2">
                            <Input
                              placeholder="הוסף תפקיד (למשל מפתח React)"
                              value={newPosition}
                              enterKeyHint="done"
                              onChange={(e) => setNewPosition(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  setEmployerProfile((prev) => ({
                                    ...prev,
                                    recruiting: { ...prev.recruiting, positions: addUniqueItem(prev.recruiting.positions, newPosition) },
                                  }));
                                  setNewPosition('');
                                }
                              }}
                            />
                            <Button
                              type="button"
                              onClick={() => {
                                setEmployerProfile((prev) => ({
                                  ...prev,
                                  recruiting: { ...prev.recruiting, positions: addUniqueItem(prev.recruiting.positions, newPosition) },
                                }));
                                setNewPosition('');
                              }}
                            >
                              הוסף
                            </Button>
                          </div>

                          <div className="flex flex-wrap gap-2 mt-3">
                            {employerProfile.recruiting.positions.map((pos, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
                              >
                                <span>{pos}</span>
                                <button
                                  type="button"
                                  aria-label={`הסרת ${pos}`}
                                  className="-my-2 flex size-[44px] items-center justify-center"
                                  onClick={() => {
                                    const updated = employerProfile.recruiting.positions.filter(
                                      (_, i) => i !== index
                                    );
                                    setEmployerProfile((prev) => ({
                                      ...prev,
                                      recruiting: { ...prev.recruiting, positions: updated },
                                    }));
                                  }}
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* מה אנחנו מחפשים במועמדים */}
                        <div>
                          <Label>מה אתם מחפשים במועמדים</Label>
                          <Textarea
                            placeholder="תארו את סוג האנשים שאתם רוצים לצרף לצוות"
                            value={employerProfile.recruiting.candidateQualities}
                            onChange={(e) =>
                              setEmployerProfile((prev) => ({
                                ...prev,
                                recruiting: { ...prev.recruiting, candidateQualities: e.target.value },
                              }))
                            }
                          />
                        </div>

                        {/* הטבות */}
                        <div>
                          <Label>הטבות לעובדים</Label>
                          <div className="flex gap-2 mt-2">
                            <Input
                              placeholder="הוסף הטבה (למשל כרטיס תן ביס)"
                              value={newBenefit}
                              enterKeyHint="done"
                              onChange={(e) => setNewBenefit(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  setEmployerProfile((prev) => ({
                                    ...prev,
                                    recruiting: { ...prev.recruiting, benefits: addUniqueItem(prev.recruiting.benefits, newBenefit) },
                                  }));
                                  setNewBenefit('');
                                }
                              }}
                            />
                            <Button
                              type="button"
                              onClick={() => {
                                setEmployerProfile((prev) => ({
                                  ...prev,
                                  recruiting: { ...prev.recruiting, benefits: addUniqueItem(prev.recruiting.benefits, newBenefit) },
                                }));
                                setNewBenefit('');
                              }}
                            >
                              הוסף
                            </Button>
                          </div>

                          <div className="flex flex-wrap gap-2 mt-3">
                            {employerProfile.recruiting.benefits.map((benefit, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full"
                              >
                                <span>{benefit}</span>
                                <button
                                  type="button"
                                  aria-label={`הסרת ${benefit}`}
                                  className="-my-2 flex size-[44px] items-center justify-center"
                                  onClick={() => {
                                    const updated = employerProfile.recruiting.benefits.filter(
                                      (_, i) => i !== index
                                    );
                                    setEmployerProfile((prev) => ({
                                      ...prev,
                                      recruiting: { ...prev.recruiting, benefits: updated },
                                    }));
                                  }}
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}


                    {step === 2 && (
                      <p className="text-center text-gray-600 dark:text-gray-300">
                        תודה! פרופיל החברה שלך מוכן 🎉
                      </p>
                    )}
                  </>
                )}

              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>



        {/* כפתורי ניווט */}
        <div className="sticky bottom-0 z-10 mt-6 flex justify-between gap-3 bg-background/90 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm">
          <Button variant="outline" className="min-h-[52px] flex-1 sm:flex-none sm:px-8" onClick={prevStep} disabled={step === 0}>
            הקודם
          </Button>
          <Button className="min-h-[52px] flex-1 sm:flex-none sm:px-8" onClick={() => {
            if (step === steps.length - 1) {
              handleFinish();
            } else {
              nextStep();
            }
          }} >{step === steps.length - 1 ? "סיום" : "הבא"}</Button>
        </div>

      </div>

    </div>
  )
}
