
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { 
  Users, 
  MessageCircle, 
  Clock, 
  Shield, 
  Zap, 
  Search,
  CheckCircle,
  ArrowLeft,
  Star,
  Quote
} from 'lucide-react'

// Import generated assets
import heroIllustration from '@/assets/jobox_hero_illustration.png'
import valueIcon1 from '@/assets/jobox_value_prop_icon1.png'
import valueIcon2 from '@/assets/jobox_value_prop_icon2.png'
import valueIcon3 from '@/assets/jobox_value_prop_icon3.png'
import valueIcon4 from '@/assets/jobox_value_prop_icon4.png'
import jobSeekerProcess from '@/assets/jobox_job_seeker_process.png'
import employerProcess from '@/assets/jobox_employer_process.png'
import successIllustration from '@/assets/jobox_success_illustration.png'
import { getRouteProps, Routes } from '@/lib/routes'
import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { ImageWithFallback } from '@/components/figma/ImageWithFallback'
import { MessageSquare } from 'lucide-react'
import { Linkedin } from 'lucide-react'
import { Facebook } from 'lucide-react'
import { Twitter } from 'lucide-react'

function LandedPage() {

  
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="header sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="header-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-reverse space-x-4">
              <a href="#top" className="brand-link">
                <span className="brand-name text-2xl font-extrabold text-gradient">Jobox</span>
              </a>
            </div>
            <nav className="primary-navigation flex items-center space-x-reverse space-x-6">
              <a href="#how-it-works" className="nav-link text-muted-foreground hover:text-foreground transition-colors font-medium">
                איך זה עובד
              </a>
              <a href="#testimonials" className="nav-link text-muted-foreground hover:text-foreground transition-colors font-medium">
                המלצות
              </a>
              <Button className="nav-button-link text-[#6B7280] bg-transparent hover:text-foreground border-transparent hover:border-border transition-colors mx-2">
                <Link to={Routes.login}>
                
                כניסה למערכת
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <main id="top" className="main-content">
      <motion.section 
      initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }} className="hero-section relative overflow-hidden gradient-bg-hero section-padding">
        <div className="hero-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hero-grid grid lg:grid-cols-2 gap-12 items-center">
            <div className="hero-copy">
                  <motion.span 
                 initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className='hero-eyebrow inline-flex items-center gap-2 text-primary font-semibold mb-6'
                    >
                    <Sparkles className="eyebrow-icon w-5 h-5" />
                      אתר התעסוקה ההפוך הראשון בישראל
                   </motion.span>
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className='hero-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-6 leading-tight'
                  >
                   המקום שבו המעסיקים{' '}
                  <span className="text-gradient">מחפשים אותך</span>
                  </motion.h1>
                    <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="hero-subheading lead text-muted-foreground mb-8 max-w-2xl"
                >
                  מפרופיל אחד להזדמנויות רבות – תן לעבודה הבאה שלך למצוא אותך.
                </motion.p>
                 <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="hero-ctas flex flex-col sm:flex-row gap-4 mb-8"
                >
                  <Button
                  size="lg"
                  className="primary-cta btn-primary font-medium text-lg px-8 py-4"
                  >
                    <Link to={Routes.signup} state={{ usertype: 'seeker' }} {...getRouteProps(Routes.signup)}>
                      אני מחפש עבודה
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    className="secondary-cta btn-secondary font-medium text-lg px-8 py-4 bg-[rgba(8,217,214,1)] text-[rgba(0,0,0,1)]"
                  >
                    <Link to={Routes.signup} state={{ usertype: 'employer' }} {...getRouteProps(Routes.signup)}>
                      אני מחפש עובדים
                    </Link>
                  </Button>
                </motion.div>
                  <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="hero-social-proof flex flex-col sm:flex-row gap-6 text-sm text-gray-600 dark:text-gray-400"
                >
                </motion.div>
            </div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="hero-media-wrapper"
              >
                <figure className="hero-figure relative">
                  <ImageWithFallback
                    alt="Hero illustration"
                    src="https://cdn.grapesjs.com/workspaces/cmfmlt6qe1g2bti1blya4nk1b/assets/af49e57b-e8a6-4bb7-b48d-8e355db2f28e__heroillustration3dv3.png"
                    className="w-full h-auto rounded-2xl shadow-2xl"
                    width={600}
                    height={400}
                  />
                </figure>
              </motion.div>
            {/* <div className="text-center lg:text-right fade-in">
              <p  className="mb-6 text-md text-primary">
                🚀 פלטפורמת חיפוש עבודה הפוכה
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                Jobox – המקום שבו{' '}
                <span className="text-primary">מעסיקים פונים אליך</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                צור פרופיל, קבל הצעות מותאמות ממעסיקים, ונהל איתם שיחה ישירה בצ'אט – 
                בצורה פשוטה, קלה וחכמה.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                {console.log()}
                <Button 
                  size="lg" 
                  asChild
                >
                  <Link to={Routes.signup} state={{usertype:'seeker'}} {...getRouteProps(Routes.signup)}  >
                    אני מחפש עבודה
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  asChild
                >
                    <Link to={Routes.signup} state={{usertype:'employer'}} {...getRouteProps(Routes.signup)}>
                      אני מחפש עובדים
                    </Link>
                </Button>
         
              </div>
              <div >
             
                       <div className="block md:hidden text-center px-2">
   <p className="mt-10 mb-3 text-lg text-muted-foreground">משתמש רשום ?</p>

                                  <Link to={Routes.login} {...getRouteProps(Routes.login)} className='text-sm font-bold'>
                                  כניסה למערכת
                                  </Link>
                            
               </div>
              </div>
            </div>
            <div className="slide-in-left">
              <img 
                src={heroIllustration} 
                alt="Jobox - פלטפורמת חיפוש עבודה הפוכה" 
                className="w-full max-w-lg mx-auto"
              />
            </div> */}
          </div>
        </div>
         {/* Background Decoration */}
          <div className="hero-background-decor absolute inset-0 pointer-events-none">
            <div className="decor-blob-primary absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl"></div>
            <div className="decor-blob-secondary absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl"></div>
          </div>
      </motion.section>
       {/* Benefits Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="benefits-section section-padding bg-background"
        >
          <div className="benefits-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="benefits-header text-center mb-16">
              <h2 className="benefits-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                למה לבחור ב-<span className="text-primary">Jobox</span>?
              </h2>
              <p className="benefits-subheading lead text-muted-foreground">
                הגיע הזמן שחיפוש עבודה יעבוד בשבילך
              </p>
            </div>
            
            <div className="benefits-grid grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.article 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="benefit-card card-minimal p-8"
              >
                <div className="benefit-icon-wrapper icon-primary mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="benefit-title text-xl font-semibold mb-4">מעסיקים פונים אליך</h3>
                <p className="benefit-description text-muted-foreground">
                  בלי לשלוח מאות קו״ח. תן למעסיקים למצוא אותך ולהציע לך תפקידים מתאימים.
                </p>
              </motion.article>

              <motion.article 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="benefit-card card-minimal p-8"
              >
                <div className="benefit-icon-wrapper icon-secondary mb-6">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="benefit-title text-xl font-semibold mb-4">התאמה חכמה</h3>
                <p className="benefit-description text-muted-foreground">
                  התאמות מבוססות כישורים, ניסיון והעדפות – הכל בשביל התאמה מקסימלית.
                </p>
              </motion.article>

              <motion.article 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="benefit-card card-minimal p-8"
              >
                <div className="benefit-icon-wrapper icon-primary mb-6">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="benefit-title text-xl font-semibold mb-4">צ'אט ישיר</h3>
                <p className="benefit-description text-muted-foreground">
                  מאשרים פתיחת צ'אט – ומתחילים לדבר. הכל במקום אחד, בקצב שלכם.
                </p>
              </motion.article>

              <motion.article 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="benefit-card card-minimal p-8"
              >
                <div className="benefit-icon-wrapper icon-secondary mb-6">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="benefit-title text-xl font-semibold mb-4">פרטיות ובטיחות</h3>
                <p className="benefit-description text-muted-foreground">
                  אימות חברות ושמירה על פרטיותכם – כך שתוכלו להרגיש בטוחים לאורך כל הדרך.
                </p>
              </motion.article>
            </div>
          </div>
        </motion.section>
          {/* How It Works Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="how-it-works"
          className="how-it-works-section py-20 bg-gray-50 dark:bg-gray-800"
        >
          <div className="how-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="how-header text-center mb-16">
              <h2 className="how-heading text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                איך זה עובד?
              </h2>
              <p className="how-subheading text-xl text-gray-600 dark:text-gray-300">
                תהליך פשוט ומהיר לשני הצדדים
              </p>
            </div>
            
            <div className="how-grid grid lg:grid-cols-2 gap-12">
              {/* Job Seekers Steps */}
              <div className="job-seekers-steps">
                <h3 className="job-seekers-title text-3xl font-bold text-primary mb-8 text-center">
                  למחפשי עבודה
                </h3>
                
                <div className="space-y-8">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="step-item flex items-start gap-4"
                  >
                    <div className="step-number w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      1
                    </div>
                    <div className="step-content">
                      <h4 className="step-heading text-lg font-semibold mb-2">צור פרופיל תוך דקות</h4>
                      <p className="step-description text-gray-600 dark:text-gray-300">
                        הוסף כישורים, ניסיון והעדפות – והמערכת תעשה את השאר.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="step-item flex items-start gap-4"
                  >
                    <div className="step-number w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      2
                    </div>
                    <div className="step-content">
                      <h4 className="step-heading text-lg font-semibold mb-2">קבל הצעות מאומתות</h4>
                      <p className="step-description text-gray-600 dark:text-gray-300">
                        מעסיקים פונים אליך ישירות עם הצעות רלוונטיות.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="step-item flex items-start gap-4"
                  >
                    <div className="step-number w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      3
                    </div>
                    <div className="step-content">
                      <h4 className="step-heading text-lg font-semibold mb-2">אשר פתיחת צ'אט והתחל</h4>
                      <p className="step-description text-gray-600 dark:text-gray-300">
                        שוחחו, שתפו קו״ח, בצעו ריאיון וחתמו על ההצעה המושלמת.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Employers Steps */}
              <div className="employers-steps">
                <h3 className="employers-title text-3xl font-bold text-secondary mb-8 text-center">
                  למעסיקים
                </h3>
                
                <div className="space-y-8">
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="step-item flex items-start gap-4"
                  >
                    <div className="step-number-secondary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      1
                    </div>
                    <div className="step-content">
                      <h4 className="step-heading text-lg font-semibold mb-2">פתח חשבון חברה מאומת</h4>
                      <p className="step-description text-gray-600 dark:text-gray-300">
                        הרשמה מהירה ואימות החברה לשקיפות ובטיחות.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="step-item flex items-start gap-4"
                  >
                    <div className="step-number-secondary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      2
                    </div>
                    <div className="step-content">
                      <h4 className="step-heading text-lg font-semibold mb-2">חפש מועמדים בפילטרים חכמים</h4>
                      <p className="step-description text-gray-600 dark:text-gray-300">
                        סננו לפי ניסיון, כישורים, שכר מועדף ועוד.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="step-item flex items-start gap-4"
                  >
                    <div className="step-number-secondary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      3
                    </div>
                    <div className="step-content">
                      <h4 className="step-heading text-lg font-semibold mb-2">שלח בקשה לצ'אט והתחל לגייס</h4>
                      <p className="step-description text-gray-600 dark:text-gray-300">
                        פנו למועמדים המתאימים ונהל תהליך גיוס מהיר ויעיל.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
          {/* Testimonials Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="testimonials"
          className="testimonials-section py-20 bg-white dark:bg-gray-900"
        >
          <div className="testimonials-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="testimonials-header text-center mb-16">
              <h2 className="testimonials-heading text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                אנשים אמיתיים, תוצאות אמיתיות
              </h2>
              <p className="testimonials-subheading text-xl text-gray-600 dark:text-gray-300">
               הצטרפו לאלפי מחפשי עבודה ומעסיקים מרוצים
              </p>
            </div>
            
            <div className="testimonials-grid grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.article 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="testimonial-card bg-white dark:bg-gray-800 p-8 rounded-xl border shadow-sm"
              >
                <p className="testimonial-quote text-gray-700 dark:text-gray-300 mb-6 text-lg">
                  "מצאתי עבודה תוך שבועיים – בלי לשלוח אפילו קו״ח אחד! המעסיק פנה אליי, והרגשתי שמבינים בדיוק מה אני מחפשת."
                </p>
                <div className="testimonial-person flex items-center gap-4">
                  <figure className="avatar-wrapper">
                    <ImageWithFallback
                      src="https://app.grapesjs.com/api/assets/random-image?query=Israeli%20woman%20smiling%20professional%20portrait%20in%20office&w=96&h=96"
                      alt="נועה כהן — מפתחת תוכנה"
                      width={48}
                      height={48}
                      className="avatar-image w-12 h-12 rounded-full"
                    />
                  </figure>
                  <div>
                    <p className="person-name font-semibold">נועה כהן</p>
                    <p className="person-role text-sm text-gray-600 dark:text-gray-400">מפתחת תוכנה, סטארט-אפ טכנולוגי</p>
                  </div>
                </div>
              </motion.article>

              <motion.article 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="testimonial-card bg-white dark:bg-gray-800 p-8 rounded-xl border shadow-sm"
              >
                <p className="testimonial-quote text-gray-700 dark:text-gray-300 mb-6 text-lg">
                  "הצלחתי לגייס שני מפתחים בחצי מהזמן הרגיל. הפילטרים והצ'אט הפכו הכל לפשוט וממוקד."
                </p>
                <div className="testimonial-person flex items-center gap-4">
                  <figure className="avatar-wrapper">
                    <ImageWithFallback
                      src="https://app.grapesjs.com/api/assets/random-image?query=Israeli%20male%20founder%20portrait%20office%20smiling&w=96&h=96"
                      alt="דוד לוי — מנהל גיוס"
                      width={48}
                      height={48}
                      className="avatar-image w-12 h-12 rounded-full"
                    />
                  </figure>
                  <div>
                    <p className="person-name font-semibold">דוד לוי</p>
                    <p className="person-role text-sm text-gray-600 dark:text-gray-400">מנהל גיוס, חברת סייבר</p>
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
        </motion.section>
  {/* CTA Sections */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="cta"
          className="cta-section-candidates section-padding gradient-bg-primary text-white"
        >
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              מוכן להתחיל את המסע לקריירה החדשה?
            </h3>
            <p className="lead opacity-90 mb-8">
              הצטרף לאלפי מחפשי עבודה שכבר מצאו את המשרה הבאה שלהם
            </p>
            <Button 
              size="lg" 
              className="bg-white text-jobox-pink hover:bg-gray-100 font-medium text-lg px-8 py-4"
            >
              <Link to={Routes.signup} state={{usertype:'seeker'}} {...getRouteProps(Routes.signup)}>
                צור פרופיל חינם
              </Link>
            </Button>
          </div>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="cta-employers"
          className="cta-section-employers py-12 bg-gray-50 dark:bg-gray-800"
        >
          <div className="cta-employers-container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="cta-employers-panel bg-white dark:bg-gray-900 p-8 rounded-xl border shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="cta-employers-copy text-center md:text-right">
                <h3 className="cta-employers-heading text-2xl font-bold mb-2">מחפשים טאלנטים במהירות?</h3>
                <p className="cta-employers-subheading text-gray-600 dark:text-gray-300">
                  פתחו חשבון חברה מאומת והתחילו לגייס היום.
                </p>
              </div>
              <Button 
                className="cta-employers-button btn-secondary whitespace-nowrap"
              >
                <Link to={Routes.signup} state={{usertype:'employer'}} {...getRouteProps(Routes.signup)}>
                  למדו איך זה עובד
                </Link>
              </Button>
            </div>
          </div>
        </motion.section>
</main>
{/* Footer */}
      <motion.footer 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="footer bg-gray-900 text-white py-16"
      >
        <div className="footer-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="footer-grid grid md:grid-cols-4 gap-8">
            <div className="footer-brand-column">
              <a href="#top" className="footer-brand-link flex items-center space-x-reverse space-x-3 mb-4">
                <span className="footer-brand-name text-3xl font-extrabold text-gradient">Jobox</span>
              </a>
              <p className="footer-brand-description text-gray-400 mb-6">
                פלטפורמת חיפוש עבודה הפוכה – מעסיקים מחפשים אותך.
              </p>
              <div className="footer-social-links flex gap-4">
                <a href="https://www.linkedin.com" target="_blank" rel="noopener" className="social-link text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="w-5 h-5"/>
               
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener" className="social-link text-gray-400 hover:text-blue-400 transition-colors">
             <Twitter className="w-5 h-5"/>
               
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener" className="social-link text-gray-400 hover:text-blue-400 transition-colors">
                  <Facebook className="w-5 h-5"/>
                 
                </a>
              </div>
            </div>

            <div className="footer-nav-column">
              <h4 className="footer-nav-heading font-semibold mb-4">ניווט</h4>
              <ul className="footer-nav-list space-y-2">
                <li><a href="#how-it-works" className="footer-nav-link text-gray-400 hover:text-white transition-colors">איך זה עובד</a></li>
                <li><a href="#testimonials" className="footer-nav-link text-gray-400 hover:text-white transition-colors">המלצות</a></li>
                <li><a href="#cta" className="footer-nav-link text-gray-400 hover:text-white transition-colors">מחירים</a></li>
                <li><a href="#top" className="footer-nav-link text-gray-400 hover:text-white transition-colors">עלינו</a></li>

              </ul>
            </div>

            <div className="footer-support-column">
              <h4 className="footer-support-heading font-semibold mb-4">תמיכה</h4>
              <ul className="footer-support-list space-y-2">
                <li><a href="mailto:support@jobox.example" className="footer-support-link text-gray-400 hover:text-white transition-colors">מרכז עזרה</a></li>
                <li><a href="mailto:hello@jobox.example" className="footer-support-link text-gray-400 hover:text-white transition-colors">צור קשר</a></li>
                <li><a href="mailto:faq@jobox.example" className="footer-support-link text-gray-400 hover:text-white transition-colors">שאלות נפוצות</a></li>
                <li><a href="mailto:report@jobox.example" className="footer-support-link text-gray-400 hover:text-white transition-colors">דווח על בעיה</a></li>
              </ul>
            </div>

            <div className="footer-legal-column">
              <h4 className="footer-legal-heading font-semibold mb-4 text-[14px]">מידע</h4>
              <ul className="footer-legal-list space-y-2">
                <li>
                  <button 
                   
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer underline"
                  >
                    תקנון האתר
                  </button>
                </li>
       <li><span className="text-gray-400">מפת האתר</span></li>
                <li><span className="text-gray-400">אבטחת מידע</span></li>
                <li><span className="text-gray-400">נגישות</span></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">© 2025 Jobox. כל הזכויות שמורות.</p>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

export default LandedPage;
