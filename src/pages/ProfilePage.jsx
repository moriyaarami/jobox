import { useState, useRef, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  MapPin, 
  Clock, 
  Star, 
  MessageCircle, 
  Heart,
  Share2,
  Eye,
  EyeOff,
  Shield,
  Verified,
  Edit3,
  Upload,
  FileText,
  Download
} from 'lucide-react';
import  GhostModeButton  from '@/components/GhostModeButton';
import { formatSalary, getCandidateProfile } from '@/lib/candidates';
import {
  isProfileDeleted,
  loadProfileState,
  resolveProfile,
  saveProfileOverride,
} from '@/lib/profileStorage';
import { Routes } from '@/lib/routes';
import { useAuth } from '@/contexts/AuthContext';
import { buildOwnProfile, isOwnProfile, ownProfileToAccountPatch } from '@/lib/ownProfile';

const ProfilePage = () => {
  const { id } = useParams();
  const { user, updateProfile } = useAuth();
  // /profile/<own id> shows the signed-in user's account profile;
  // other ids are the mock candidates from search.
  const isOwn = isOwnProfile(user, id);
  const [isInterested, setIsInterested] = useState(false);
  const [cvRequested, setCvRequested] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [cvFile, setCvFile] = useState(null);
  const fileInputRef = useRef(null);

  // Mock candidates come from src/lib/candidates.js with local
  // edits/deletion layered on top (src/lib/profileStorage.js). The own
  // profile comes from the account (src/lib/ownProfile.js) instead, so a
  // registered user is not "not found". null = unknown/deleted id.
  const resolveForId = () =>
    isOwn
      ? buildOwnProfile(user)
      : resolveProfile(getCandidateProfile(id), loadProfileState(localStorage));
  const [candidate, setCandidate] = useState(resolveForId);
  const [editForm, setEditForm] = useState(() => candidate);
  const [isDeleted, setIsDeleted] = useState(() =>
    isProfileDeleted(loadProfileState(localStorage), id),
  );

  // Re-resolve when navigating from one profile to another without unmount.
  useEffect(() => {
    const state = loadProfileState(localStorage);
    const resolved = isOwn
      ? buildOwnProfile(user)
      : resolveProfile(getCandidateProfile(id), state);
    setCandidate(resolved);
    setEditForm(resolved);
    setIsDeleted(!isOwn && isProfileDeleted(state, id));
    setIsInterested(false);
    setCvRequested(false);
    setCvFile(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isOwn]);

  const handleInterest = () => {
    setIsInterested(!isInterested);
  };

  const handleCvRequest = () => {
    setCvRequested(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    // Keep top-level workType/availability in sync with preferences so
    // search filters see the edited values. Saved to localStorage (demo,
    // no backend) so the edit survives a refresh.
    const updated = {
      ...editForm,
      id: candidate.id,
      workType: editForm.preferences.workType,
      availability: editForm.preferences.availability,
    };
    if (isOwn) {
      // Own edits persist on the account (registry + session), so they
      // survive logout/login — not just as a local mock override.
      await updateProfile(ownProfileToAccountPatch(updated, user));
    } else {
      saveProfileOverride(localStorage, candidate.id, updated);
    }
    setCandidate(updated);
    setEditForm(updated);
    setIsEditDialogOpen(false);
  };

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayInputChange = (field, index, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

   const handleNestedArrayInputChange = (arrayField, index, subField, value) => {
    setEditForm(prev => ({
      ...prev,
      [arrayField]: prev[arrayField].map((item, i) =>
        i === index ? { ...item, [subField]: value } : item
      )
    }));
  };

  const handleObjectInputChange = (field, subField, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: {
        ...prev[field],
        [subField]: value
      }
    }));
  };

  const addArrayItem = (field) => {
    if (field === 'experience_details') {
      setEditForm(prev => ({
        ...prev,
        [field]: [...prev[field], { title: '', company: '', period: '', description: '' }]
      }));
    } else if (field === 'education') {
      setEditForm(prev => ({
        ...prev,
        [field]: [...prev[field], { degree: '', institution: '', year: '' }]
      }));
    } else {
      setEditForm(prev => ({
        ...prev,
        [field]: [...prev[field], '']
      }));
    }
  };

  const removeArrayItem = (field, index) => {
    setEditForm(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleCvUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      setCvFile(file);
      // Only the file name is kept locally (demo, no backend upload), so
      // it survives a refresh like the rest of the profile edits.
      const updated = { ...candidate, cvFileName: file.name };
      if (isOwn) {
        updateProfile(ownProfileToAccountPatch(updated, user));
      } else {
        saveProfileOverride(localStorage, candidate.id, updated);
      }
      setCandidate(updated);
      setEditForm(updated);
    } else {
      alert('אנא בחר קובץ PDF בלבד');
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  if (!candidate) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardContent className="text-center space-y-4">
            <h1 className="text-2xl font-bold">
              {isDeleted ? 'הפרופיל נמחק' : 'המועמד לא נמצא'}
            </h1>
            <p className="text-muted-foreground">
              {isDeleted
                ? 'הפרופיל הזה נמחק מהמכשיר הזה ולא יופיע עוד בתוצאות החיפוש.'
                : 'לא קיים מועמד עם המזהה הזה. ייתכן שהקישור שגוי או שהפרופיל הוסר.'}
            </p>
            <Button asChild>
              <Link to={Routes.search}>חזרה לחיפוש מועמדים</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Card */}
      <Card>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex shrink-0 flex-col items-center md:items-start">
              <Avatar className="w-24 h-24">
                <AvatarImage src={candidate.profileImage} />
                <AvatarFallback className="text-2xl">
                  {(candidate.name || '?').split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              {isOwn && (
                <div className="mt-2 flex max-w-full items-center justify-center gap-2">
                  <GhostModeButton defaultValue="active" />
                </div>
              )}
            </div>
            
            <div className="min-w-0 flex-1 space-y-4">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h1 className="min-w-0 break-words text-2xl font-bold">{candidate.name}</h1>
                  {candidate.isVerified && (
                    <Verified className="h-5 w-5 text-blue-500" />
                  )}
                  {isOwn && <Badge variant="secondary">הפרופיל שלי</Badge>}
                </div>
                <p className="text-lg text-muted-foreground">{candidate.title}</p>
              </div>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {candidate.location}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {candidate.experience}
                </div>
                {candidate.salary && (
                  <div className="flex items-center gap-1">
                    {formatSalary(candidate.salary)}
                  </div>
                )}
                {/* <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {candidate.rating}
                </div> */}
              </div>
              
              <p className="text-muted-foreground">{candidate.bio}</p>
            </div>
          </div>
          {!isOwn && (
          <div className="flex flex-wrap gap-3 mt-6">
            <Button
              onClick={handleInterest}
              variant={isInterested ? "default" : "outline"}
              className="flex-1 sm:flex-none"
            >
              <Heart className={`h-4 w-4 ${isInterested ? 'fill-current' : ''}`} />
              {isInterested ? 'סומן עניין' : 'סימון עניין'}
            </Button>
            
            <Button 
              onClick={handleCvRequest}
              disabled={cvRequested}
              className="flex-1 sm:flex-none"
            >
              {cvRequested ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  בקשה נשלחה
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  בקשה לצפייה בקורות חיים
                </>
              )}
            </Button>
            
            <Button variant="outline" className="flex-1 sm:flex-none">
              <MessageCircle className="h-4 w-4" />
              שליחת הודעה
            </Button>
            
            <Button variant="ghost" size="icon" aria-label="שיתוף פרופיל">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
          )}

            {/* Profile management (edit / CV) is for the owner only — never
              shown on someone else's profile. */}
          {isOwn && (
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t sm:flex-row sm:flex-wrap">
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="min-h-[44px] w-full sm:w-auto sm:flex-none">
                  <Edit3 className="h-4 w-4" />
                  עריכת פרטים
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto sm:max-w-3xl">
                <DialogHeader>
                  <DialogTitle>עריכת פרופיל</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleEditSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">שם מלא</Label>
                      <Input
                        id="name"
                        value={editForm.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="title">תפקיד</Label>
                      <Input
                        id="title"
                        value={editForm.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">מיקום</Label>
                      <Input
                        id="location"
                        value={editForm.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="experience">ניסיון</Label>
                      <Input
                        id="experience"
                        value={editForm.experience}
                        onChange={(e) => handleInputChange('experience', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="salary">שכר מבוקש</Label>
                      <Input
                        id="salary"
                        value={editForm.salary}
                        onChange={(e) => handleInputChange('salary', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="bio">תיאור אישי</Label>
                    <Textarea
                      id="bio"
                      value={editForm.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <Label>כישורים</Label>
                    {editForm.skills.map((skill, index) => (
                      <div key={index} className="flex gap-2 mt-2">
                        <Input
                          value={skill}
                          onChange={(e) => handleArrayInputChange('skills', index, e.target.value)}
                          placeholder="כישור"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeArrayItem('skills', index)}
                        >
                          הסר
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addArrayItem('skills')}
                      className="mt-2"
                    >
                      הוסף כישור
                    </Button>
                  </div>
                    <div>
                    <Label>ניסיון תעסוקתי</Label>
                    {editForm.experience_details.map((exp, index) => (
                      <div key={index} className="space-y-2 border p-2 rounded-md mt-2">
                        <div>
                          <Label htmlFor={`exp-title-${index}`}>תפקיד</Label>
                          <Input
                            id={`exp-title-${index}`}
                            value={exp.title}
                            onChange={(e) => handleNestedArrayInputChange('experience_details', index, 'title', e.target.value)}
                            placeholder="תפקיד"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`exp-company-${index}`}>חברה</Label>
                          <Input
                            id={`exp-company-${index}`}
                            value={exp.company}
                            onChange={(e) => handleNestedArrayInputChange('experience_details', index, 'company', e.target.value)}
                            placeholder="חברה"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`exp-period-${index}`}>תקופה</Label>
                          <Input
                            id={`exp-period-${index}`}
                            value={exp.period}
                            onChange={(e) => handleNestedArrayInputChange('experience_details', index, 'period', e.target.value)}
                            placeholder="תקופה"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`exp-description-${index}`}>תיאור</Label>
                          <Textarea
                            id={`exp-description-${index}`}
                            value={exp.description}
                            onChange={(e) => handleNestedArrayInputChange('experience_details', index, 'description', e.target.value)}
                            placeholder="תיאור"
                            rows={2}
                          />
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeArrayItem('experience_details', index)}
                          className="w-full"
                        >
                          הסר ניסיון
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addArrayItem('experience_details')}
                      className="mt-2"
                    >
                      הוסף ניסיון תעסוקתי
                    </Button>
                  </div>
                  
                  <div>
                    <Label>שפות</Label>
                    {editForm.languages.map((language, index) => (
                      <div key={index} className="flex gap-2 mt-2">
                        <Input
                          value={language}
                          onChange={(e) => handleArrayInputChange('languages', index, e.target.value)}
                          placeholder="שפה ורמה"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeArrayItem('languages', index)}
                        >
                          הסר
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addArrayItem('languages')}
                      className="mt-2"
                    >
                      הוסף שפה
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="workType">סוג עבודה</Label>
                      <Input
                        id="workType"
                        value={editForm.preferences.workType}
                        onChange={(e) => handleObjectInputChange('preferences', 'workType', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="availability">זמינות</Label>
                      <Input
                        id="availability"
                        value={editForm.preferences.availability}
                        onChange={(e) => handleObjectInputChange('preferences', 'availability', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="sticky bottom-0 -mx-1 flex justify-end gap-2 bg-background/95 px-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm">
                    <Button type="button" variant="outline" className="min-h-[44px] flex-1 sm:flex-none" onClick={() => setIsEditDialogOpen(false)}>
                      ביטול
                    </Button>
                    <Button type="submit" className="min-h-[44px] flex-1 sm:flex-none">
                      שמור שינויים
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleCvUpload}
              accept=".pdf"
              style={{ display: 'none' }}
            />
            
            <Button variant="outline" onClick={triggerFileUpload} className="min-h-[44px] w-full min-w-0 sm:w-auto sm:flex-none">
              <Upload className="h-4 w-4 shrink-0" />
              <span className="min-w-0 truncate">
                {cvFile ? cvFile.name : candidate.cvFileName || 'העלאת קורות חיים'}
              </span>
            </Button>
          </div>
          )}
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>כישורים טכניים</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card>
            <CardHeader>
              <CardTitle>ניסיון תעסוקתי</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {candidate.experience_details.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  עדיין לא נוסף ניסיון תעסוקתי לפרופיל.
                </p>
              )}
              {candidate.experience_details.map((exp, index) => (
                <div key={index} className="border-r-2 border-primary pr-4">
                  <h4 className="font-semibold">{exp.title}</h4>
                  <p className="text-muted-foreground">{exp.company}</p>
                  <p className="text-sm text-muted-foreground">{exp.period}</p>
                  <p className="mt-2">{exp.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle>השכלה</CardTitle>
            </CardHeader>
            <CardContent>
              {candidate.education.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  עדיין לא נוספה השכלה לפרופיל.
                </p>
              )}
              {candidate.education.map((edu, index) => (
                <div key={index}>
                  <h4 className="font-semibold">{edu.degree}</h4>
                  <p className="text-muted-foreground">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.year}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* CV File */}
          {candidate.cvFileName && (
            <Card>
              <CardHeader>
                <CardTitle>קורות חיים</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-500" />
                  <span className="min-w-0 flex-1 truncate text-sm" title={candidate.cvFileName}>{candidate.cvFileName}</span>
                  <Button variant="ghost" size="icon" aria-label="הורדת קורות חיים">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Languages */}
          <Card>
            <CardHeader>
              <CardTitle>שפות</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {candidate.languages.map((lang, index) => (
                  <div key={index} className="text-sm">
                    {lang}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>העדפות עבודה</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <span className="font-medium">סוג עבודה: </span>
                <span className="text-muted-foreground">{candidate.preferences.workType}</span>
              </div>
              <div>
                <span className="font-medium">זמינות: </span>
                <span className="text-muted-foreground">{candidate.preferences.availability}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span className="text-sm">פרופיל מאומת</span>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Notice */}
          <Card className="bg-muted/50">
            <CardContent>
              <div className="flex items-start gap-2">
                <Shield className="h-4 w-4 text-blue-500 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium mb-1">הגנת פרטיות</p>
                  <p className="text-muted-foreground">
                    פרטי הקשר יחשפו רק לאחר אישור המועמד לבקשת הקורות חיים
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

