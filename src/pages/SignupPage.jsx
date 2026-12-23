import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Routes } from '@/lib/routes';
import { Mail, Lock, Eye, EyeOff, User, Building2, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const SignupPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { signup } = useAuth();
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  // Canonical user type is 'seeker' (older builds also used 'job_seeker').
  const [userType, setUserType] = useState(
    location.state?.usertype === 'employer' ? 'employer' : 'seeker'
  );
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    companyName: ''
  });



  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'נא להזין שם מלא';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'נא להזין כתובת אימייל תקינה';
    }
    if (formData.password.length < 6) {
      errors.password = 'הסיסמה חייבת להכיל לפחות 6 תווים';
    }
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'הסיסמאות אינן תואמות';
    }
    setFieldErrors(errors);
    const firstErrorField = Object.keys(errors)[0];
    if (firstErrorField) {
      document.getElementById(firstErrorField)?.focus();
      return;
    }
    setIsLoading(true);
    // The password is validated above and then discarded: with no backend
    // there is nowhere safe to store it, so it is never persisted or logged.
    const result = await signup({
      email: formData.email,
      name: formData.fullName,
      type: userType,
      companyName: formData.companyName,
    });
    setIsLoading(false);
    if (!result.success) {
      setError(result.error);
      return;
    }
    navigate(Routes.OnboardingWizard, {
      replace: true,
      state: { usertype: userType, email: result.user.email },
    });
  };

  const handleSocialLogin = () => {
    setError('התחברות חברתית אינה זמינה בגרסת הדמו');
  };

  /* const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }; */

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 flex items-center justify-center p-3 sm:p-5 relative overflow-x-clip" dir="rtl">
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      <div className="w-full max-w-[500px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="card-minimal p-5 sm:p-12 shadow-2xl border border-border/50 backdrop-blur-sm bg-card/95">
            <div className="text-center mb-6 sm:mb-10">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-6"
              >
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="text-3xl font-extrabold text-gradient">הצטרפו ל-Jobox</span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <p className="text-sm text-primary font-semibold">
                    פלטפורמת חיפוש העבודה ההפוכה
                  </p>
                </div>
                <p className="text-muted-foreground font-normal max-w-md mx-auto leading-relaxed">
                  הצטרפו לאלפי מחפשי עבודה ומעסיקים מרוצים
                </p>
              </motion.div>
            </div>
            {/* User Type Selection */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8"
            >
              <p className="text-sm font-medium text-foreground mb-4 text-center">
                בחרו את סוג החשבון המתאים לכם
              </p>
              <div className="flex gap-3" role="group" aria-label="סוג חשבון">
                <motion.button
                  type="button"
                  aria-pressed={userType === 'seeker'}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex-1 min-h-[44px] p-4 sm:p-5 border-2 rounded-xl text-center cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${userType === 'seeker'
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
                    : 'border-border bg-card hover:border-primary/50 hover:bg-primary/3 hover:shadow-md'
                    }`}
                  onClick={() => setUserType('seeker')}
                >
                  {userType === 'seeker' && (
                    <span className="absolute top-2 start-2 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  <div className="flex flex-col items-center">
                    <div className={`p-3 rounded-lg mb-3 ${userType === 'seeker' ? 'bg-primary/15' : 'bg-muted'
                      }`}>
                      <User className={`w-5 h-5 ${userType === 'seeker' ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                    </div>
                    <span className="text-sm font-semibold text-foreground">מחפש עבודה</span>
                    <span className="text-xs text-muted-foreground mt-1">צור פרופיל וקבל הצעות</span>
                  </div>
                </motion.button>

                <motion.button
                  type="button"
                  aria-pressed={userType === 'employer'}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex-1 min-h-[44px] p-4 sm:p-5 border-2 rounded-xl text-center cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${userType === 'employer'
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
                    : 'border-border bg-card hover:border-primary/50 hover:bg-primary/3 hover:shadow-md'
                    }`}
                  onClick={() => setUserType('employer')}
                >
                  {userType === 'employer' && (
                    <span className="absolute top-2 start-2 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  <div className="flex flex-col items-center">
                    <div className={`p-3 rounded-lg mb-3 ${userType === 'employer' ? 'bg-primary/15' : 'bg-muted'
                      }`}>
                      <Building2 className={`w-5 h-5 ${userType === 'employer' ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                    </div>
                    <span className="text-sm font-semibold text-foreground">מעסיק</span>
                    <span className="text-xs text-muted-foreground mt-1">חפש וגייס מועמדים</span>
                  </div>
                </motion.button>
              </div>
            </motion.div>

            {error && <p role="alert" className="text-red-600 text-sm text-center mb-4">{error}</p>}
            {/* Registration Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-5 mb-8">
              <div>
                <Label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-2 text-right">
                  שם מלא
                </Label>
                <div className="relative">
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.fullName}
                    onChange={(e) => { setFormData({ ...formData, fullName: e.target.value }); setFieldErrors((f) => ({ ...f, fullName: '' })); }}
                    className="w-full min-h-[52px] pr-12 pl-4 border-2 border-border rounded-xl bg-input-background transition-all duration-300 focus:border-primary focus:shadow-lg focus:shadow-primary/10"
                    required
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
                    dir="rtl"
                  />
                  <User className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                </div>
                {fieldErrors.fullName && <p id="fullName-error" role="alert" className="mt-1.5 text-sm text-red-600">{fieldErrors.fullName}</p>}
              </div>
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-foreground mb-2 text-right">
                  כתובת אימייל
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    enterKeyHint="next"
                    value={formData.email}
                    onChange={(e) => { setFormData({ ...formData, email: e.target.value }); setFieldErrors((f) => ({ ...f, email: '' })); }}
                    className="w-full min-h-[52px] pr-12 pl-4 text-left border-2 border-border rounded-xl bg-input-background transition-all duration-300 focus:border-primary focus:shadow-lg focus:shadow-primary/10"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                    dir="ltr"
                  />
                  <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                </div>
                {fieldErrors.email && <p id="email-error" role="alert" className="mt-1.5 text-sm text-red-600">{fieldErrors.email}</p>}
              </div>

              <div>
                <Label htmlFor="password" className="block text-sm font-medium text-foreground mb-2 text-right">
                  סיסמה
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    enterKeyHint="next"
                    value={formData.password}
                    onChange={(e) => { setFormData({ ...formData, password: e.target.value }); setFieldErrors((f) => ({ ...f, password: '' })); }}
                    className="w-full min-h-[52px] pr-12 pl-14 border-2 border-border rounded-xl bg-input-background transition-all duration-300 focus:border-primary focus:shadow-lg focus:shadow-primary/10"
                    required
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={fieldErrors.password ? 'password-error' : 'password-hint'}
                    dir="rtl"
                  />
                  <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <button
                    type="button"
                    aria-label={showPassword ? 'הסתרת סיסמה' : 'הצגת סיסמה'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-1 top-1/2 flex size-[44px] -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldErrors.password
                  ? <p id="password-error" role="alert" className="mt-1.5 text-sm text-red-600">{fieldErrors.password}</p>
                  : <p id="password-hint" className="mt-1.5 text-sm text-muted-foreground">לפחות 6 תווים</p>}
              </div>
              <div>
                <Label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2 text-right">
                  אישור סיסמה
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    enterKeyHint="done"
                    value={formData.confirmPassword}
                    onChange={(e) => { setFormData({ ...formData, confirmPassword: e.target.value }); setFieldErrors((f) => ({ ...f, confirmPassword: '' })); }}
                    className="w-full min-h-[52px] pr-12 pl-14 border-2 border-border rounded-xl bg-input-background transition-all duration-300 focus:border-primary focus:shadow-lg focus:shadow-primary/10"
                    required
                    aria-invalid={Boolean(fieldErrors.confirmPassword)}
                    aria-describedby={fieldErrors.confirmPassword ? 'confirmPassword-error' : undefined}
                    dir="rtl"
                  />
                  <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <button
                    type="button"
                    aria-label={showConfirmPassword ? 'הסתרת אישור סיסמה' : 'הצגת אישור סיסמה'}
                    aria-pressed={showConfirmPassword}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute left-1 top-1/2 flex size-[44px] -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldErrors.confirmPassword && <p id="confirmPassword-error" role="alert" className="mt-1.5 text-sm text-red-600">{fieldErrors.confirmPassword}</p>}
              </div>
              <div className="sticky bottom-0 -mx-1 bg-card/95 px-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-sm">
              <Button
                type="submit"
                disabled={isLoading}
                className={`w-full min-h-[52px] py-4 btn-primary font-semibold text-lg rounded-xl transition-all duration-300 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5'
                  }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    נרשם...
                  </div>
                ) : (
                  userType === 'seeker' ? 'הצטרפו כמחפשי עבודה' : 'הצטרפו כמעסיק'
                )}
              </Button>
              </div>
            </form>
            {/* Social Login */}
            <div className="space-y-3 mb-6">
              <Button
                type="button"
                onClick={() => handleSocialLogin('google')}
                className="w-full py-3.5 border-2 border-border rounded-xl bg-card text-foreground font-medium transition-all duration-300 hover:border-muted-foreground hover:bg-muted/20 flex items-center justify-center gap-3"
              >
                <span className="font-bold text-[#4285f4] text-base">G</span>
                המשך עם Google
              </Button>

              <Button
                type="button"
                onClick={() => handleSocialLogin('linkedin')}
                className="w-full py-3.5 border-2 border-border rounded-xl bg-card text-foreground font-medium transition-all duration-300 hover:border-muted-foreground hover:bg-muted/20 flex items-center justify-center gap-3"
              >
                <span className="font-bold text-[#0077b5] text-base">in</span>
                המשך עם LinkedIn
              </Button>
            </div>
            {/* Login/Register Toggle */}
            <div className="text-center mb-6">
              <p className="text-sm text-muted-foreground">
                כבר יש לכם חשבון?{' '}
                <Link to={Routes.login} className="inline-flex min-h-[44px] items-center px-1 text-secondary hover:text-secondary/80 font-medium transition-colors underline">
                  התחברו כאן
                </Link>
              </p>
            </div>

            {/* Back to Homepage */}
            <div className="text-center">
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex min-h-[44px] items-center justify-center gap-2 mx-auto px-4 rounded-lg hover:bg-muted/50">
                <ArrowRight className="w-4 h-4" />
                חזרה לעמוד הראשי
              </Link>
            </div>
          </Card>

        </motion.div>
      </div>

      {/*   <form onSubmit={handleSubmit} className="space-y-6">
          User Type Selection 
          <div className="space-y-3">
            <Label>סוג המשתמש</Label>
            <RadioGroup value={userType} onValueChange={setUserType} className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2 space-x-reverse">
                <RadioGroupItem value="seeker" id="seeker" className="mx-2"/>
                <Label htmlFor="seeker" className="flex items-center gap-2 cursor-pointer">
                  <User className="h-4 w-4" />
                  מחפש עבודה
                </Label>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <RadioGroupItem value="employer" id="employer" className="mx-2"/>
                <Label htmlFor="employer" className="flex items-center gap-2 cursor-pointer">
                  <Building2 className="h-4 w-4" />
                  מעסיק
                </Label>
              </div>
            </RadioGroup>
          </div>

          Personal Information 
          {userType === 'seeker' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">שם פרטי</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="שם פרטי"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">שם משפחה</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="שם משפחה"
                />
              </div>
            </div>
          )}

         Company Information 
          {userType === 'employer' && (
            <div className="space-y-2">
              <Label htmlFor="companyName">שם החברה</Label>
              <Input
                id="companyName"
                name="companyName"
                required
                value={formData.companyName}
                onChange={handleChange}
                placeholder="שם החברה"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">כתובת אימייל</Label>
            <div className="relative">
              <Mail className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="pr-10"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">סיסמה</Label>
            <div className="relative">
              <Lock className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={handleChange}
                className="pr-10 pl-10"
                placeholder="בחרו סיסמה חזקה"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute left-0 top-0 h-full px-3"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">אישור סיסמה</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="הזינו שוב את הסיסמה"
            />
          </div>

          <Button type="submit" className="w-full">
            הרשמה
          </Button>
        </form> */}

      {/*  <div className="space-y-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">או</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="w-full">
              Google
            </Button>
            <Button variant="outline" className="w-full">
              LinkedIn
            </Button>
          </div> 
        </div> */}

      {/*  <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            כבר יש לכם חשבון?{' '}
            <Link 
              to={Routes.login} 
               
              className="font-medium text-primary hover:underline"
            >
              היכנסו כאן
            </Link>
          </p>
          <Link 
            to={Routes.home} 
           {...getRouteProps(Routes.home)} 
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            חזרה לדף הבית
          </Link>
        </div> */}
    </div>

  );
};

export default SignupPage;

