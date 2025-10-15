import React, { useState } from 'react';
import { motion,AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { CheckCircle, User, Briefcase, Users, Building, Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export function OnboardingWizard() {
 const location =useLocation();
 const userData=location.state || {};
 console.log(userData)

 return (
  <motion.div>
    <h1>Onboarding Wizard</h1>
  </motion.div>
 )
}
