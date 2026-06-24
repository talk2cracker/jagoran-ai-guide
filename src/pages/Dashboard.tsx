import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { History, BookOpen, MessageSquare, Save, Settings, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button';

const Dashboard = () => {
  const { t } = useLanguage();

  const user = {
    name: 'Mustapha Hashim',
    email: 'mmhashim.ug@atbu.edu.ng',
    phone: '08012345678',
    state: 'Bauchi',
    lga: 'Bauchi',
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Profile */}
        <aside className="lg:w-1/3">
          <Card className="sticky top-24 border-primary/10 shadow-sm overflow-hidden">
            <div className="h-32 bg-primary relative">
              <div className="absolute -bottom-12 left-6">
                <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-secondary text-white text-2xl font-bold">MH</AvatarFallback>
                </Avatar>
              </div>
            </div>
            <CardContent className="pt-16 pb-6 px-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-muted-foreground">{user.email}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">{user.state}</Badge>
                  <Badge variant="outline">{user.lga}</Badge>
                </div>
              </div>

              <div className="space-y-2 border-t pt-6">
                <div className="flex justify-between text-sm py-2">
                  <span className="text-muted-foreground">{t.auth.phone}</span>
                  <span className="font-medium">{user.phone}</span>
                </div>
                <div className="flex justify-between text-sm py-2">
                  <span className="text-muted-foreground">{t.dashboard.preferredLanguage}</span>
                  <span className="font-medium">Hausa</span>
                </div>
              </div>

              <div className="mt-8 space-y-2">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Settings className="h-4 w-4" /> Edit Profile
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3 text-destructive hover:bg-destructive/5">
                  <LogOut className="h-4 w-4" /> Logout
                </Button>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Main Content */}
        <main className="lg:flex-1 space-y-8">
          <h1 className="text-3xl font-bold">{t.dashboard.title}</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-xs text-muted-foreground">{t.dashboard.viewedGuides}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">45</p>
                  <p className="text-xs text-muted-foreground">{t.dashboard.aiQueries}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Save className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-xs text-muted-foreground">{t.dashboard.savedActions}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <History className="h-5 w-5 text-primary" />
                {t.dashboard.history}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 border rounded-xl hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        {i === 1 ? <BookOpen className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-medium">{i === 1 ? 'Viewed NIN Guide' : 'AI Query: Passport costs'}</p>
                        <p className="text-xs text-muted-foreground">Oct 24, 2023 • 10:30 AM</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">View</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
