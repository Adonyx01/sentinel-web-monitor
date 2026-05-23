
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, Monitor, Users, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check if user is already logged in
  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Validate form
    if (!email || !password) {
      setError('Veuillez remplir tous les champs requis');
      setIsLoading(false);
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      setIsLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (isLogin) {
        // Default admin login
        if (email === 'admin@monitoring.com' && password === 'admin123') {
          const user = {
            id: 1,
            email: 'admin@monitoring.com',
            role: 'admin',
            lastLogin: new Date().toISOString()
          };
          localStorage.setItem('currentUser', JSON.stringify(user));
          toast({
            title: "Connexion réussie",
            description: "Bienvenue dans l'application de monitoring",
          });
          navigate('/dashboard');
        } else if (email === 'user@monitoring.com' && password === 'user123') {
          const user = {
            id: 2,
            email: 'user@monitoring.com',
            role: 'user',
            lastLogin: new Date().toISOString()
          };
          localStorage.setItem('currentUser', JSON.stringify(user));
          toast({
            title: "Connexion réussie",
            description: "Bienvenue dans l'application de monitoring",
          });
          navigate('/dashboard');
        } else {
          setError('Email ou mot de passe incorrect');
        }
      } else {
        // Registration logic would go here
        toast({
          title: "Inscription réussie",
          description: "Votre compte a été créé avec succès",
        });
        setIsLogin(true);
      }
    } catch (error) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left side - Branding */}
        <div className="text-white space-y-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-500 p-3 rounded-lg">
              <Monitor className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold">Sentinel Monitor</h1>
          </div>
          
          <h2 className="text-4xl font-bold leading-tight">
            Surveillance intelligente pour vos infrastructures
          </h2>
          
          <p className="text-xl text-blue-100">
            Monitoring en temps réel, alertes proactives et gestion centralisée 
            de tous vos équipements et services critiques.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <Shield className="h-6 w-6 text-green-400 mb-2" />
              <h3 className="font-semibold">Sécurisé</h3>
              <p className="text-sm text-blue-100">Authentification avancée</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <Monitor className="h-6 w-6 text-blue-400 mb-2" />
              <h3 className="font-semibold">Temps réel</h3>
              <p className="text-sm text-blue-100">Monitoring instantané</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <AlertTriangle className="h-6 w-6 text-yellow-400 mb-2" />
              <h3 className="font-semibold">Alertes</h3>
              <p className="text-sm text-blue-100">Notifications proactives</p>
            </div>
          </div>
        </div>

        {/* Right side - Login Form */}
        <Card className="w-full max-w-md mx-auto bg-white/95 backdrop-blur-sm shadow-2xl border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-800">
              {isLogin ? 'Connexion' : 'Inscription'}
            </CardTitle>
            <CardDescription>
              {isLogin 
                ? 'Accédez à votre tableau de bord de monitoring' 
                : 'Créez votre compte pour commencer'
              }
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@monitoring.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full"
                  required
                />
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full"
                    required
                  />
                </div>
              )}

              {error && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-600">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={isLoading}
              >
                {isLoading ? 'Connexion...' : (isLogin ? 'Se connecter' : "S'inscrire")}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {isLogin 
                  ? "Pas de compte ? S'inscrire" 
                  : "Déjà un compte ? Se connecter"
                }
              </button>
            </div>

            {isLogin && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm">
                <strong>Comptes de démonstration :</strong>
                <div className="mt-2 space-y-1">
                  <div>Admin: admin@monitoring.com / admin123</div>
                  <div>User: user@monitoring.com / user123</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
