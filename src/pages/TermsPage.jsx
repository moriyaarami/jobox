import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowRight, Shield, FileText, Users, Scale } from 'lucide-react';
import { Routes } from '@/lib/routes';
import { useNavigate } from "react-router-dom";

export default function TermsPage() {
    console.log("✅ in TermsPage component loaded");

    const navigate = useNavigate()

    const onBack = () => {
        navigate(Routes.home);
    }
    return (
        <div className="min-h-screen bg-background" dir="rtl">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4 space-x-reverse">
                            <Button
                                onClick={onBack}
                                variant="ghost"
                                className="flex items-center space-x-2 space-x-reverse hover:text-primary"
                            >
                                <ArrowRight className="w-4 h-4" />
                                <span>חזרה לעמוד הראשי</span>
                            </Button>
                        </div>

                        <div className="flex items-center space-x-4 space-x-reverse">
                            <span className="brand-name text-2xl font-extrabold text-gradient">Jobox</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <div className="flex justify-center mb-6">
                            <div className="icon-primary">
                                <Scale className="w-8 h-8" />
                            </div>
                        </div>
                        <h1 className="mb-4">תקנון Jobox – תנאי שימוש ומדיניות פרטיות</h1>
                        <p className="text-muted-foreground text-lg mb-6">
                            עודכן לאחרונה: 1 באוקטובר 2025
                        </p>
                        <Card className="card-minimal p-6 bg-accent">
                            <p className="text-sm leading-relaxed">
                                תקנון זה מהווה הסכם משפטי מחייב בין משתמשי הפלטפורמה Jobox לבין מפעיליה – מתנאל בנאיס (מייסד ומנכ״ל) ומוריה ערמי (סמנכ״לית ומפתחת ראשית) (להלן יחד: "Jobox" או "המפעילים"). השימוש בפלטפורמה מהווה הסכמה מלאה ובלתי מותנית לכל תנאי התקנון להלן. משתמש שאינו מסכים לאחד או יותר מתנאי התקנון נדרש להימנע מכל שימוש בפלטפורמה.
                            </p>
                        </Card>
                    </div>

                    {/* Content Sections */}
                    <div className="space-y-8">
                        {/* הגדרות */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <Card className="card-minimal p-8">
                                <div className="flex items-center mb-6">
                                    <div className="icon-secondary ml-4">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <h2>חלק א' – הגדרות</h2>
                                </div>
                                <div className="space-y-4 text-foreground/90">
                                    <div className="bg-accent/50 p-4 rounded-lg">
                                        <strong>"הפלטפורמה"</strong> – אתר האינטרנט ושירותי Jobox, לרבות יישומים נלווים, מערכת צ'אט, אלגוריתם התאמות וכל רכיב טכנולוגי או עיצובי.
                                    </div>
                                    <div className="bg-accent/50 p-4 rounded-lg">
                                        <strong>"משתמש"</strong> – כל אדם מעל גיל 18 אשר עושה שימוש בפלטפורמה, לרבות "מועמד" (מחפש עבודה) ו־"מעסיק".
                                    </div>
                                    <div className="bg-accent/50 p-4 rounded-lg">
                                        <strong>"מועמד"</strong> – משתמש היוצר פרופיל אישי לשם קבלת פניות ממעסיקים.
                                    </div>
                                    <div className="bg-accent/50 p-4 rounded-lg">
                                        <strong>"מעסיק"</strong> – משתמש המאותר כמחפש עובדים לצורך התקשרות תעסוקתית.
                                    </div>
                                    <div className="bg-accent/50 p-4 rounded-lg">
                                        <strong>"המפעילים"</strong> – מייסדי ומפעילי הפלטפורמה: מתנאל בנאיס ומוריה ערמי, לרבות כל נציגיהם.
                                    </div>
                                    <div className="bg-accent/50 p-4 rounded-lg">
                                        <strong>"עמלת הצלחה"</strong> – תשלום חד־פעמי בשיעור 10% מהשכר החודשי הממוצע שסוכם בין המועמד והמעסיק, המחויב על ידי המעסיק לטובת Jobox עם כריתת חוזה העסקה.
                                    </div>
                                </div>
                            </Card>
                        </motion.section>

                        {/* תנאי שימוש */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <Card className="card-minimal p-8">
                                <div className="flex items-center mb-6">
                                    <div className="icon-primary ml-4">
                                        <Users className="w-6 h-6" />
                                    </div>
                                    <h2>חלק ב' – תנאי שימוש</h2>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="mb-4 text-primary">
                                            1. גילוי כללי
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>1.1</strong> Jobox מצויה בשלב
                                                פיילוט ואינה חברה בע"מ רשומה בשלב זה. כל
                                                התחייבות משפטית עתידית תחול גם עם שינוי
                                                מעמד משפטי.
                                            </p>
                                            <p>
                                                <strong>1.2</strong> המפעילים שומרים
                                                לעצמם את הזכות לשנות, לעדכן או לתקן את
                                                התקנון בכל עת. נוסח מעודכן יחול מרגע
                                                פרסומו בפלטפורמה.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-primary">
                                            2. שימוש מותר בפלטפורמה
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>2.1</strong> השימוש מותר אך ורק
                                                לבגירים (18+).
                                            </p>
                                            <p>
                                                <strong>2.2</strong> המשתמש מתחייב למסור
                                                פרטים נכונים ומדויקים ולהימנע מכל שימוש
                                                אסור או בלתי חוקי.
                                            </p>
                                            <div>
                                                <p>
                                                    <strong>2.3</strong> נאסר על המשתמש:
                                                </p>
                                                <ul className="mr-6 mt-2 space-y-1">
                                                    <li>
                                                        <strong>א.</strong> העלאת תוכן מטעה,
                                                        פוגעני, מפר זכויות יוצרים או זכויות
                                                        צד ג'.
                                                    </li>
                                                    <li>
                                                        <strong>ב.</strong> שימוש בפלטפורמה
                                                        למטרות הונאה, התחזות או גיוס אסור.
                                                    </li>
                                                    <li>
                                                        <strong>ג.</strong> ניסיון חדירה,
                                                        העתקה, פגיעה או שיבוש בפלטפורמה.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-primary">
                                            3. אחריות ושחרור
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>3.1</strong> Jobox משמשת כמתווכת
                                                טכנולוגית בלבד. Jobox איננה צד לחוזי
                                                העסקה, אינה מתחייבת להצלחתם ואינה נושאת
                                                בכל אחריות בקשר אליהם.
                                            </p>
                                            <p>
                                                <strong>3.2</strong> כל התקשרות, משא
                                                ומתן, העסקה או סיום העסקה – באחריות מלאה
                                                ובלעדית של המועמד והמעסיק.
                                            </p>
                                            <p>
                                                <strong>3.3</strong> Jobox אינה מתחייבת
                                                כי השימוש בפלטפורמה יהיה נטול שיבושים,
                                                תקלות, פריצות, וירוסים או טעויות.
                                            </p>
                                            <p>
                                                <strong>3.4</strong> המפעילים לא יישאו
                                                בכל אחריות, ישירה או עקיפה, לנזק ממוני,
                                                תדמיתי או אחר שייגרם למשתמש כתוצאה
                                                מהשימוש בפלטפורמה.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-primary">
                                            4. תשלומים ועמלות
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>4.1</strong> מועמדים – השימוש
                                                חינמי.
                                            </p>
                                            <p>
                                                <strong>4.2</strong> מעסיקים – עם העסקת
                                                מועמד באמצעות הפלטפורמה, המעסיק מחויב
                                                לשלם עמלת הצלחה בשיעור 10% מהשכר החודשי
                                                הממוצע שסוכם עם המועמד.
                                            </p>
                                            <p>
                                                <strong>4.3</strong> התשלום יבוצע תוך 14
                                                יום ממועד תחילת ההעסקה באמצעות העברה
                                                בנקאית, כרטיס אשראי, PayPal או כל אמצעי
                                                אחר שייקבע.
                                            </p>
                                            <p>
                                                <strong>4.4</strong> אי־תשלום יהווה הפרה
                                                יסודית של התקנון ויזכה את Jobox בכל סעד
                                                משפטי העומד לרשותה.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-primary">
                                            5. קניין רוחני
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>5.1</strong> כל זכויות הקניין
                                                הרוחני בפלטפורמה – לרבות תוכנה, עיצוב,
                                                גרפיקה, סימנים מסחריים, אלגוריתמים
                                                ותכנים – הינם רכושם הבלעדי של Jobox.
                                            </p>
                                            <p>
                                                <strong>5.2</strong> אין להעתיק, לשכפל,
                                                לשדר, לפרסם, למסחר או לנצל בכל דרך אחרת
                                                את תכני הפלטפורמה ללא אישור מפורש מראש
                                                ובכתב מהמפעילים.
                                            </p>
                                            <p>
                                                <strong>5.3</strong> העלאת תוכן על ידי
                                                המשתמש מקנה ל־Jobox רישיון בלתי־בלעדי,
                                                עולמי, חופשי מתמלוגים לשימוש בתוכן לצורך
                                                הפעלת הפלטפורמה.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-primary">
                                            6. ביטול, חסימה והשעיה
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>6.1</strong> Jobox רשאית, לפי
                                                שיקול דעתה הבלעדי, לחסום או למחוק חשבון
                                                משתמש, להסיר תוכן, או למנוע גישה, אם
                                                יופר תנאי התקנון.
                                            </p>
                                            <p>
                                                <strong>6.2</strong> לא תהיה למשתמש כל
                                                טענה או דרישה בגין פעולה כאמור.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-primary">
                                            7. הדין החל וסמכות השיפוט
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>7.1</strong> על התקנון יחולו
                                                דיני מדינת ישראל בלבד.
                                            </p>
                                            <p>
                                                <strong>7.2</strong> סמכות השיפוט
                                                הבלעדית נתונה לבית המשפט המוסמך במחוז תל
                                                אביב־יפו.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.section>

                        {/* מדיניות פרטיות */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <Card className="card-minimal p-8">
                                <div className="flex items-center mb-6">
                                    <div className="icon-secondary ml-4">
                                        <Shield className="w-6 h-6" />
                                    </div>
                                    <h2>חלק ג' – מדיניות פרטיות</h2>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            1. עקרונות כלליים
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>1.1</strong> Jobox מכבדת את
                                                פרטיות המשתמשים ופועלת לפי חוק הגנת
                                                הפרטיות, תשמ"א–1981 והוראות ה־GDPR.
                                            </p>
                                            <p>
                                                <strong>1.2</strong> השימוש בפלטפורמה
                                                מהווה הסכמה מפורשת למדיניות זו, לרבות
                                                שימוש בעוגיות (Cookies) וב־Google
                                                Analytics.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            2. סוגי מידע שנאסף
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>2.1</strong> מידע שמוסר המשתמש:
                                                פרטי קשר, קורות חיים, ניסיון, כישורים.
                                            </p>
                                            <p>
                                                <strong>2.2</strong> מידע טכני: כתובות
                                                IP, נתוני גלישה, סוג דפדפן ומכשיר.
                                            </p>
                                            <p>
                                                <strong>2.3</strong> מידע שנאסף באמצעות
                                                עוגיות וכלי אנליטיקה לצורך שיפור השירות.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            3. שימוש במידע
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>3.1</strong> לצורך תפעול
                                                הפלטפורמה, שיפור השירות, ניתוח נתוני
                                                שימוש, אבטחה ומניעת הונאות.
                                            </p>
                                            <p>
                                                <strong>3.2</strong> התאמת הצעות עבודה
                                                ומשרות.
                                            </p>
                                            <p>
                                                <strong>3.3</strong> יצירת קשר עם
                                                המשתמשים ומתן עדכונים.
                                            </p>
                                            <p>
                                                <strong>3.4</strong> עמידה בהוראות דין,
                                                צווים שיפוטיים או דרישות רגולטוריות.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            4. מסירת מידע לצדדים שלישיים
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <div>
                                                <p>
                                                    <strong>4.1</strong> Jobox לא תמסור
                                                    מידע אישי לצד שלישי אלא במקרים הבאים:
                                                </p>
                                                <ul className="mr-6 mt-2 space-y-1">
                                                    <li>
                                                        <strong>א.</strong> בהסכמת המשתמש.
                                                    </li>
                                                    <li>
                                                        <strong>ב.</strong> לצורך תפעול
                                                        השירות (ספקי ענן, סליקה, אירוח).
                                                    </li>
                                                    <li>
                                                        <strong>ג.</strong> מכוח צו בית משפט
                                                        או חובה בדין.
                                                    </li>
                                                    <li>
                                                        <strong>ד.</strong> במקרה של העברת
                                                        פעילות/מכירה/מיזוג עסקי.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            5. Cookies
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>5.1</strong> Jobox משתמשת בקובצי
                                                Cookies לשיפור חוויית המשתמש, ניתוח
                                                נתונים והתאמת תכנים.
                                            </p>
                                            <p>
                                                <strong>5.2</strong> המשתמש רשאי לשנות
                                                הגדרות דפדפן ולחסום Cookies, אולם חלק
                                                מהשירותים עלולים שלא לפעול כראוי.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            6. אבטחת מידע
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                <strong>6.1</strong> Jobox נוקטת באמצעים
                                                סבירים ומקובלים לאבטחת מידע.
                                            </p>
                                            <p>
                                                <strong>6.2</strong> יחד עם זאת, Jobox
                                                אינה מתחייבת כי מערכותיה חסינות לחלוטין,
                                                ולא תישא באחריות לנזקים כתוצאה מפריצות
                                                או שימוש בלתי מורשה.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            7. זכויות המשתמש
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <div>
                                                <p>בכפוף לדין החל, המשתמש רשאי:</p>
                                                <ul className="mr-6 mt-2 space-y-1">
                                                    <li>
                                                        <strong>א.</strong> לעיין במידע
                                                        השמור עליו.
                                                    </li>
                                                    <li>
                                                        <strong>ב.</strong> לבקש תיקון מידע
                                                        מוטעה.
                                                    </li>
                                                    <li>
                                                        <strong>ג.</strong> לבקש מחיקת מידע.
                                                    </li>
                                                    <li>
                                                        <strong>ד.</strong> לבקש הפסקת שימוש
                                                        במידע לצרכי שיווק ישיר.
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            8. עדכונים במדיניות
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>
                                                Jobox שומרת לעצמה את הזכות לשנות את
                                                מדיניות הפרטיות מעת לעת. שינויים מהותיים
                                                יפורסמו באתר.
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="mb-4 text-secondary">
                                            9. יצירת קשר
                                        </h3>
                                        <div className="space-y-3 mr-4">
                                            <p>לשאלות בנושא פרטיות ניתן לפנות אל:</p>
                                            <div className="bg-accent/50 p-4 rounded-lg mt-3">
                                                <p>
                                                    <strong>דוא"ל:</strong>{" "}
                                                    support@jobox.co.il
                                                </p>
                                                <p>
                                                    <strong>כתובת:</strong> רחוב העבודה
                                                    12, תל אביב, ישראל
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.section>
                    </div>

                    {/* Back to Main Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-center mt-12"
                    >
                        <Button
                            onClick={onBack}
                            className="btn-primary px-8 py-3"
                        >
                            חזרה לעמוד הראשי
                        </Button>
                    </motion.div>
                </motion.div>
            </main>

            {/* Footer */}
            <footer className="border-t border-border bg-card/30 mt-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="text-center">
                        <div className="flex justify-center items-center space-x-2 space-x-reverse mb-4">
                            <span className="brand-name text-xl font-extrabold text-gradient">Jobox</span>
                            <span className="text-muted-foreground">© 2025 כל הזכויות שמורות</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            פלטפורמת חיפוש עבודה חכמה ומתקדמת לשוק הישראלי
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
