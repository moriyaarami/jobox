import React, { useState } from 'react';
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


  const currentStep = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  const nextStep = () => {
    let isValid = true;
    let errorMessage = "";

    if (usertype === "seeker") {
      if (step === 0) {
        const { fullName, role, location, salaryExpectation, about } = userProfile.personalInfo;
        if (!fullName || !role || !location || !salaryExpectation || !about) {
          isValid = false;
          errorMessage = "נא למלא את כל השדות";

          setTimeout(() => {
            setError("");
          }, 3000);
        }
      }

      if (step === 2) {
        const { skills, languages, jobType, availability } = userProfile.skillsAndPreferences;
        if (skills.length === 0 || languages.length === 0 || !jobType || !availability) {
          isValid = false;
          errorMessage = "נא למלא את כל השדות";
        }

        setTimeout(() => {
          setError("");
        }, 3000);
      }
    }

    if (usertype === "employer") {
      if (step === 0) {
        const { companyName, companyRole, location, field, companySize, about } = employerProfile.companyInfo;
        if (!companyName || !companyRole || !location || !field || !companySize || !about) {
          isValid = false;
          errorMessage = "נא למלא את כל השדות";
        }

        setTimeout(() => {
          setError("");
        }, 3000);
      }

      if (step === 1) {
        const { positions, candidateQualities, benefits } = employerProfile.recruiting;
        if (positions.length === 0 || !candidateQualities || benefits.length === 0) {
          isValid = false;
          errorMessage = "נא למלא את כל השדות";
        }

        setTimeout(() => {
          setError("");
        }, 3000);
      }
    }


    if (!isValid) {
      setError(errorMessage)
      return;
    }

    setError("");
    setStep(prev => prev + 1)

    /*  if (step < steps.length - 1) setStep(step + 1); */
  }

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  }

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
      className="min-h-screen flex items-center justify-center bg-gradient-to-br 
      from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4"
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            {/* כרטיס */}
            <Card className="shadow-xl border-none bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold">{currentStep.title}</CardTitle>
                <p className="text-muted-foreground">{currentStep.description}</p>
              </CardHeader>
              {error && (
                <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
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
                          value={userProfile.fullName}
                          onChange={(e) => handleChange("personalInfo", e)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="role">תפקיד</Label>
                        <Input
                          id="role"
                          name="role"
                          placeholder="הקלד/י את תפקידך"
                          value={userProfile.role}
                          onChange={(e) => handleChange("personalInfo", e)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="location">עיר מגורים</Label>
                        <Input
                          id="location"
                          name="location"
                          placeholder="הקלד/י את עיר מגוריך"
                          value={userProfile.location}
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
                          value={userProfile.about}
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
                                className="text-red-500 hover:text-red-700"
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
                            <SelectValue placeholder="בחר זמינות" />
                          </SelectTrigger>
                          <SelectContent>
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
                              onChange={(e) => setNewPosition(e.target.value)}
                            />
                            <Button
                              onClick={() => {
                                if (newPosition.trim() !== "") {
                                  setEmployerProfile((prev) => ({
                                    ...prev,
                                    recruiting: {
                                      ...prev.recruiting,
                                      positions: [...prev.recruiting.positions, newPosition.trim()],
                                    },
                                  }));
                                  setNewPosition("");
                                }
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
                              onChange={(e) => setNewBenefit(e.target.value)}
                            />
                            <Button
                              onClick={() => {
                                if (newBenefit.trim() !== "") {
                                  setEmployerProfile((prev) => ({
                                    ...prev,
                                    recruiting: {
                                      ...prev.recruiting,
                                      benefits: [...prev.recruiting.benefits, newBenefit.trim()],
                                    },
                                  }));
                                  setNewBenefit("");
                                }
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
        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={prevStep} disabled={step === 0}>
            הקודם
          </Button>
          <Button onClick={() => {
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
