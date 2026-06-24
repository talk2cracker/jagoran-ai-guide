import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface AuthProps {
  mode: 'login' | 'register';
}

const Auth: React.FC<AuthProps> = ({ mode }) => {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-20 flex justify-center items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl border-primary/10">
          <CardHeader className="space-y-2 text-center">
            <CardTitle className="text-3xl font-bold">
              {mode === 'login' ? t.auth.login : t.auth.register}
            </CardTitle>
            <CardDescription>
              {mode === 'login' ? 'Welcome back to JAG Hausa' : 'Create an account to save your progress'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mode === 'register' && (
              <div className="space-y-2">
                <Label htmlFor="name">{t.auth.fullName}</Label>
                <Input id="name" placeholder="John Doe" />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">{t.auth.email}</Label>
              <Input id="email" type="email" placeholder="email@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t.auth.password}</Label>
              <Input id="password" type="password" />
            </div>
            {mode === 'register' && (
              <div className="space-y-2">
                <Label htmlFor="confirm">{t.auth.confirmPassword}</Label>
                <Input id="confirm" type="password" />
              </div>
            )}
            <Button className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 mt-4">
              {mode === 'login' ? t.auth.login : t.auth.register}
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 text-center">
            <div className="text-sm text-muted-foreground">
              {mode === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <Link to="/register" className="text-primary font-semibold hover:underline">
                    {t.auth.register}
                  </Link>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <Link to="/login" className="text-primary font-semibold hover:underline">
                    {t.auth.login}
                  </Link>
                </>
              )}
            </div>
            {mode === 'login' && (
              <Button variant="link" className="text-sm">
                {t.auth.forgotPassword}
              </Button>
            )}
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};

export default Auth;
