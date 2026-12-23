import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Routes } from '@/lib/routes';
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import { SetLogInStorage } from '@/LocalStorage/logInStorage';
import { Sparkles } from 'lucide-react';
import { Mail } from 'lucide-react';
import { Lock } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);


  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'נא להזין כתובת אימייל תקינה';
    }
    if (!password) errors.password = 'נא להזין סיסמה';
    setFieldErrors(errors);
    const firstErrorField = Object.keys(errors)[0];
    if (firstErrorField) {
      document.getElementById(firstErrorField)?.focus();
      return;
    }
    setIsLoading(true);

    const result = await login(email, password);
    if (result.success) {
      SetLogInStorage(true);
      navigate('/', { replace: true });
    } else {
      setError(result.error);
    }

    setIsLoading(false);


  };

  const handleSocialLogin = () => {
    setError('התחברות חברתית אינה זמינה בגרסת הדמו');
  };

  /*   const handleGoogleLogin = async () => {
      setError('');
      setIsLoading(true);
      
      const result = await loginWithGoogle();
      
      if (result.success) {
        navigate('/', { replace: true });
      } else {
        setError(result.error || 'שגיאה בהתחברות עם Google');
      }
      
      setIsLoading(false);
    };
  
    const handleLinkedInLogin = async () => {
      setError('');
      setIsLoading(true);
      
      const result = await loginWithLinkedIn();
      
      if (result.success) {
        navigate('/', { replace: true });
      } else {
        setError(result.error || 'שגיאה בהתחברות עם LinkedIn');
      }
      
      setIsLoading(false);
    }; */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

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
                  <span className="text-3xl font-extrabold text-gradient">ברוכים השבים ל-Jobox</span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <p className="text-sm text-primary font-semibold">
                    פלטפורמת חיפוש העבודה ההפוכה
                  </p>
                </div>
                <p className="text-muted-foreground font-normal max-w-md mx-auto leading-relaxed">
                  התחברו כדי להמשיך מאיפה שעצרתם
                </p>
              </motion.div>
            </div>
            {error && <p role="alert" className="text-red-600 text-sm mt-2 text-center p-3">{error}</p>}
            {/* Registration Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-5 mb-8">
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
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setFieldErrors((f) => ({ ...f, email: '' })); }}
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
                    autoComplete="current-password"
                    enterKeyHint="done"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setFieldErrors((f) => ({ ...f, password: '' })); }}
                    className="w-full min-h-[52px] pr-12 pl-14 border-2 border-border rounded-xl bg-input-background transition-all duration-300 focus:border-primary focus:shadow-lg focus:shadow-primary/10"
                    required
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={fieldErrors.password ? 'password-error' : undefined}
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
                {fieldErrors.password && <p id="password-error" role="alert" className="mt-1.5 text-sm text-red-600">{fieldErrors.password}</p>}
              </div>

              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => setError('איפוס סיסמה אינו זמין בגרסת הדמו — אפשר להירשם מחדש עם אותו אימייל')}
                  className="inline-flex min-h-[44px] items-center px-1 text-sm font-medium text-secondary underline transition-colors hover:text-secondary/80"
                >
                  שכחתי סיסמה
                </button>
              </div>
              <div className="sticky bottom-0 -mx-1 bg-card/95 px-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-sm">
              <Button
                type="submit"
                disabled={isLoading}
                className={`w-full min-h-[52px] py-4 btn-primary font-semibold text-lg rounded-xl transition-all duration-300 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5'
                  }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white ml-2"></div>
                    'מתחבר'
                  </div>
                ) : (
                  'כניסה למערכת'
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
                אין לכם חשבון?{' '}
                <Link to={Routes.signup} className="inline-flex min-h-[44px] items-center px-1 text-secondary hover:text-secondary/80 font-medium transition-colors underline">
                  הרשמו כאן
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


      {/*     <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            <Link to="/" className="text-primary hover:text-primary/80">
              Jobox
            </Link>
          </CardTitle>
          <p className="text-muted-foreground">התחבר לחשבון שלך</p>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

       
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">אימייל</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                disabled={isLoading}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">סיסמה</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="הכנס סיסמה"
                  disabled={isLoading}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                  מתחבר...
                </>
              ) : (
                'התחבר'
              )}
            </Button>
          </form>
          
         <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">או</span>
            </div>
          </div> 
          
         <div className="space-y-2">
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              ) : (
                <>
                  <svg className="ml-2 h-4 w-4" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  התחבר עם Google
                </>
              )}
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={handleLinkedInLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              ) : (
                <>
                  <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  התחבר עם LinkedIn
                </>
              )}
            </Button>
          </div>
          
          <div className="text-center text-sm">
            <span className="text-muted-foreground">אין לך חשבון? </span>
            <Link to={Routes.signup} className="text-primary hover:underline">
              הירשם כאן
            </Link>
          </div>
          
          <div className="text-center">
            <Link to="/" className="text-sm text-muted-foreground hover:underline">
              חזור לדף הבית
            </Link>
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
};

export default LoginPage;

