import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Users, FileText, Globe, Bell, Activity, LayoutDashboard, Plus } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

const Admin = () => {
  const { t } = useLanguage();

  const stats = [
    { label: t.admin.stats.totalUsers, value: '12,450', icon: <Users className="h-5 w-5" />, color: 'bg-blue-500' },
    { label: t.admin.stats.aiRequests, value: '85,200', icon: <Activity className="h-5 w-5" />, color: 'bg-green-500' },
    { label: t.admin.stats.mostViewed, value: 'NIN', icon: <FileText className="h-5 w-5" />, color: 'bg-purple-500' },
    { label: t.admin.stats.announcementsPosted, value: '24', icon: <Bell className="h-5 w-5" />, color: 'bg-orange-500' },
  ];

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-muted/30">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-background border-r hidden lg:block p-6">
        <div className="space-y-8">
          <div>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Main</h2>
            <nav className="space-y-1">
              <Button variant="secondary" className="w-full justify-start gap-3">
                <LayoutDashboard className="h-4 w-4" /> {t.admin.title}
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3">
                <Users className="h-4 w-4" /> {t.admin.manageUsers}
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3">
                <FileText className="h-4 w-4" /> {t.admin.manageServices}
              </Button>
            </nav>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Content</h2>
            <nav className="space-y-1">
              <Button variant="ghost" className="w-full justify-start gap-3">
                <Bell className="h-4 w-4" /> {t.admin.announcements}
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3">
                <Globe className="h-4 w-4" /> {t.admin.manageLocations}
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3">
                <Activity className="h-4 w-4" /> {t.admin.manageAI}
              </Button>
            </nav>
          </div>
        </div>
      </aside>

      {/* Admin Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">{t.admin.title}</h1>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Service
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg text-white ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold">{stat.value}</h3>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t.admin.manageUsers}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[1, 2, 3, 4, 5].map((i) => (
                  <TableRow key={i}>
                    <TableCell>
                      <div className="font-medium">Sani Bello</div>
                      <div className="text-xs text-muted-foreground">sani@example.com</div>
                    </TableCell>
                    <TableCell>Kano, Nigeria</TableCell>
                    <TableCell>NIN Guide</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Active</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Edit</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Admin;
