import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Routes, getRouteProps } from '@/lib/routes';
import { Search, Users, MessageCircle, Shield, Zap, Globe } from 'lucide-react';
import successIllustration from '@/assets/success-illustration.png';
import { GetLogInStatus, SetLogInStorage } from '@/LocalStorage/logInStorage';
import { useAuth } from '@/contexts/AuthContext';
import LandedPage from './LandedPage';

const PlaceholderPage = ({ title }) => (
  <div className="text-center space-y-4">
    <h1 className="text-3xl font-bold">{title}</h1>
    <p className="text-muted-foreground">עמוד זה בפיתוח</p>
  </div>
);

const HomePage = () => {
  const { user, isAuthenticated } = useAuth();
  if (isAuthenticated && user) {
    return (
      <div className="space-y-8 sm:space-y-12">
        {/* Welcome Section for Authenticated Users */}
        <section className="text-center space-y-6">

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight pt-4">
            שלום, <span className="text-primary">{user.name}</span>!
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {user.type === 'seeker'
              ? 'הפרופיל שלך פעיל ומעסיקים יכולים לפנות אליך. כדאי לבדוק את ההודעות לעדכונים.'
              : 'ברוכים הבאים למערכת החיפוש שלנו — כאן אפשר למצוא את המועמדים המתאימים לחברה.'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/*  <Button size="lg" asChild>
              <Link to="/dashboard">
                לוח הבקרה שלי
              </Link>
            </Button> */}
            <Button size="lg" variant={user.type === 'seeker' ? 'outline' : 'default'} asChild className="min-h-[52px]">
              <Link to="/messages">הודעות</Link>
            </Button>
            <Button size="lg" variant={user.type === 'seeker' ? 'default' : 'outline'} asChild className="min-h-[52px]">
              {user.type === 'seeker' ? (
                <Link to={Routes.profile(user.id)} {...getRouteProps(Routes.profile(user.id))}>
                  הפרופיל שלי
                </Link>
              ) : (
                <Link to={Routes.employerProfile(user.id)} {...getRouteProps(Routes.employerProfile(user.id))}>
                  הפרופיל שלי
                </Link>
              )}
            </Button>
            {user.type === "employer" && (
              <Button size="lg" asChild className="min-h-[52px]">
                <Link to="/search">
                  חיפוש מועמדים
                </Link>
              </Button>
            )}

          </div>
        </section>

        {/* Quick Actions for Authenticated Users */}
        <section className="mx-auto w-full max-w-2xl rounded-xl border bg-card p-6 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            {user.type === 'seeker' ? (
              <MessageCircle className="h-6 w-6 text-primary" />
            ) : (
              <Search className="h-6 w-6 text-primary" />
            )}
          </div>
          <h2 className="mb-2 text-xl font-semibold">
            {user.type === 'seeker' ? 'הצעות עבודה' : 'מועמדים חדשים'}
          </h2>
          <p className="mx-auto mb-5 max-w-md text-muted-foreground">
            {user.type === 'seeker'
              ? 'עדיין אין הצעות חדשות. ככל שהפרופיל שלך מלא ומעודכן יותר, כך מעסיקים ימצאו אותך מהר יותר.'
              : 'עדיין לא חיפשת מועמדים. התחל חיפוש כדי לראות מי מתאים למשרות שלך.'}
          </p>
          {user.type === 'seeker' ? (
            <Button size="lg" asChild className="min-h-[52px] w-full sm:w-auto">
              <Link to={Routes.profile(user.id)} {...getRouteProps(Routes.profile(user.id))}>
                עדכון הפרופיל שלי
              </Link>
            </Button>
          ) : (
            <Button size="lg" asChild className="min-h-[52px] w-full sm:w-auto">
              <Link to="/search">חיפוש מועמדים</Link>
            </Button>
          )}
        </section>

        {/* Info Section */}
        <section className="bg-muted rounded-lg p-8 text-center space-y-6">
          <div className="mb-6">
            <img
              src={successIllustration}
              alt="הצלחה בחיפוש עבודה"
              className="mx-auto w-32 h-32 object-contain"
            />
          </div>
          <h2 className="text-2xl font-bold">רוצה לדעת עוד על Jobox?</h2>
          <p className="text-muted-foreground">
            למד עוד על הפלטפורמה שלנו ואיך היא עובדת
          </p>
          <Button variant="outline" asChild>
            <Link to={Routes.terms}>מידע נוסף</Link>
          </Button>
        </section>
      </div>
    );
  }
  return (<>

    <LandedPage />

  </>

  );
};

export default HomePage;

