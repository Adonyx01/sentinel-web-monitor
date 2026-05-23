
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Monitor, 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Activity,
  Server,
  Wifi,
  Database,
  LogOut,
  Settings,
  Bell
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { useToast } from '@/hooks/use-toast';

const Dashboard = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [devices, setDevices] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (!user) {
      navigate('/');
      return;
    }
    setCurrentUser(JSON.parse(user));
    loadMockData();
  }, [navigate]);

  const loadMockData = () => {
    // Mock devices data
    setDevices([
      { id: 1, name: 'Serveur Web Principal', ip: '192.168.1.10', type: 'serveur', status: 'actif', lastCheck: '2 min', cpu: 45, memory: 68, uptime: '15 jours' },
      { id: 2, name: 'Base de données MySQL', ip: '192.168.1.11', type: 'serveur', status: 'actif', lastCheck: '1 min', cpu: 23, memory: 45, uptime: '30 jours' },
      { id: 3, name: 'Capteur Température DC1', ip: '192.168.1.50', type: 'capteur', status: 'inactif', lastCheck: '10 min', cpu: 0, memory: 0, uptime: '0 jours' },
      { id: 4, name: 'Switch Principal', ip: '192.168.1.1', type: 'network', status: 'actif', lastCheck: '30 sec', cpu: 12, memory: 25, uptime: '45 jours' },
      { id: 5, name: 'Firewall', ip: '192.168.1.2', type: 'network', status: 'en_maintenance', lastCheck: '5 min', cpu: 0, memory: 0, uptime: '0 jours' }
    ]);

    // Mock alerts data
    setAlerts([
      { id: 1, deviceId: 3, type: 'critique', message: 'Capteur Température hors ligne', time: '5 min ago', isActive: true },
      { id: 2, deviceId: 1, type: 'avertissement', message: 'CPU utilisation élevée (85%)', time: '15 min ago', isActive: true },
      { id: 3, deviceId: 5, type: 'information', message: 'Firewall en maintenance programmée', time: '1 h ago', isActive: true },
      { id: 4, deviceId: 2, type: 'avertissement', message: 'Espace disque faible (90%)', time: '2 h ago', isActive: false }
    ]);

    // Mock users data
    setUsers([
      { id: 1, email: 'admin@monitoring.com', role: 'admin', isActive: true, lastLogin: '2024-01-15 14:30', createdAt: '2024-01-01' },
      { id: 2, email: 'user@monitoring.com', role: 'user', isActive: true, lastLogin: '2024-01-15 10:15', createdAt: '2024-01-05' },
      { id: 3, email: 'tech@monitoring.com', role: 'user', isActive: false, lastLogin: '2024-01-10 16:45', createdAt: '2024-01-10' }
    ]);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    toast({
      title: "Déconnexion",
      description: "Vous avez été déconnecté avec succès",
    });
    navigate('/');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'actif': return 'text-green-600 bg-green-100';
      case 'inactif': return 'text-red-600 bg-red-100';
      case 'en_maintenance': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critique': return 'text-red-600 bg-red-100 border-red-200';
      case 'avertissement': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'information': return 'text-blue-600 bg-blue-100 border-blue-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  // Mock chart data
  const performanceData = [
    { time: '00:00', cpu: 20, memory: 45, network: 12 },
    { time: '04:00', cpu: 15, memory: 42, network: 8 },
    { time: '08:00', cpu: 45, memory: 55, network: 25 },
    { time: '12:00', cpu: 65, memory: 68, network: 45 },
    { time: '16:00', cpu: 55, memory: 62, network: 35 },
    { time: '20:00', cpu: 35, memory: 48, network: 18 },
    { time: '24:00', cpu: 25, memory: 40, network: 10 }
  ];

  const deviceStatusData = [
    { name: 'Actifs', value: devices.filter(d => d.status === 'actif').length, color: '#10b981' },
    { name: 'Inactifs', value: devices.filter(d => d.status === 'inactif').length, color: '#ef4444' },
    { name: 'Maintenance', value: devices.filter(d => d.status === 'en_maintenance').length, color: '#f59e0b' }
  ];

  if (!currentUser) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-500 p-2 rounded-lg">
                <Monitor className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Sentinel Monitor</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-sm">
                {currentUser.role === 'admin' ? 'Administrateur' : 'Utilisateur'}
              </Badge>
              <span className="text-sm text-gray-600">{currentUser.email}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="devices">Appareils</TabsTrigger>
            <TabsTrigger value="alerts">Alertes</TabsTrigger>
            {currentUser.role === 'admin' && (
              <TabsTrigger value="users">Utilisateurs</TabsTrigger>
            )}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Appareils Total</CardTitle>
                  <Monitor className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{devices.length}</div>
                  <p className="text-xs text-muted-foreground">
                    {devices.filter(d => d.status === 'actif').length} actifs
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Alertes Actives</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">
                    {alerts.filter(a => a.isActive).length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {alerts.filter(a => a.isActive && a.type === 'critique').length} critiques
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Disponibilité</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">98.7%</div>
                  <p className="text-xs text-muted-foreground">
                    +0.3% ce mois
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Utilisateurs</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{users.length}</div>
                  <p className="text-xs text-muted-foreground">
                    {users.filter(u => u.isActive).length} actifs
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Système</CardTitle>
                  <CardDescription>CPU, Mémoire et Réseau (24h)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="cpu" stroke="#3b82f6" name="CPU %" />
                      <Line type="monotone" dataKey="memory" stroke="#10b981" name="Mémoire %" />
                      <Line type="monotone" dataKey="network" stroke="#f59e0b" name="Réseau %" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>État des Appareils</CardTitle>
                  <CardDescription>Répartition par statut</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={deviceStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {deviceStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>Alertes Récentes</CardTitle>
                <CardDescription>Dernières notifications système</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.slice(0, 5).map((alert) => (
                    <Alert key={alert.id} className={getAlertColor(alert.type)}>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        <div className="flex justify-between items-center">
                          <span>{alert.message}</span>
                          <span className="text-xs">{alert.time}</span>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Devices Tab */}
          <TabsContent value="devices" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des Appareils</CardTitle>
                <CardDescription>Liste de tous les équipements surveillés</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {devices.map((device) => (
                    <div key={device.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          {device.type === 'serveur' && <Server className="h-5 w-5 text-blue-500" />}
                          {device.type === 'network' && <Wifi className="h-5 w-5 text-green-500" />}
                          {device.type === 'capteur' && <Activity className="h-5 w-5 text-purple-500" />}
                          
                          <div>
                            <h3 className="font-semibold">{device.name}</h3>
                            <p className="text-sm text-gray-600">{device.ip}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <Badge className={getStatusColor(device.status)}>
                            {device.status}
                          </Badge>
                          <span className="text-sm text-gray-500">
                            Vérifié il y a {device.lastCheck}
                          </span>
                        </div>
                      </div>
                      
                      {device.status === 'actif' && (
                        <div className="mt-4 grid grid-cols-3 gap-4">
                          <div>
                            <div className="flex justify-between text-sm">
                              <span>CPU</span>
                              <span>{device.cpu}%</span>
                            </div>
                            <Progress value={device.cpu} className="mt-1" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm">
                              <span>Mémoire</span>
                              <span>{device.memory}%</span>
                            </div>
                            <Progress value={device.memory} className="mt-1" />
                          </div>
                          <div className="text-sm">
                            <span className="text-gray-600">Uptime: </span>
                            <span className="font-medium">{device.uptime}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des Alertes</CardTitle>
                <CardDescription>Toutes les notifications et alertes système</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <Alert key={alert.id} className={getAlertColor(alert.type)}>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-medium">{alert.message}</div>
                            <div className="text-xs mt-1">
                              Appareil ID: {alert.deviceId} • {alert.time}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant={alert.isActive ? "destructive" : "secondary"}>
                              {alert.isActive ? 'Active' : 'Résolue'}
                            </Badge>
                            <Badge variant="outline" className="capitalize">
                              {alert.type}
                            </Badge>
                          </div>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab (Admin only) */}
          {currentUser.role === 'admin' && (
            <TabsContent value="users" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Gestion des Utilisateurs</CardTitle>
                  <CardDescription>Administration des comptes utilisateurs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.map((user) => (
                      <div key={user.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="bg-gray-100 p-2 rounded-full">
                              <Users className="h-4 w-4 text-gray-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold">{user.email}</h3>
                              <p className="text-sm text-gray-600">
                                Créé le {user.createdAt}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                              {user.role}
                            </Badge>
                            <Badge className={user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {user.isActive ? 'Actif' : 'Inactif'}
                            </Badge>
                            <span className="text-sm text-gray-500">
                              Dernière connexion: {user.lastLogin}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
