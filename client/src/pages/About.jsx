import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Heart, Users, Target, Award } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">About NEMSU Fun Run</h1>
          
          <Card className="mb-8 bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p className="text-lg leading-relaxed">
                The NEMSU Fun Run is an annual charity event organized by North Eastern Mindanao State University 
                to promote health and wellness while supporting meaningful causes in our community. Every year, 
                students, faculty, staff, and community members come together to run, walk, and contribute to 
                charitable initiatives that make a real difference.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              { icon: Heart, title: 'Charity', desc: 'All proceeds go to supporting local community projects and scholarships.' },
              { icon: Users, title: 'Community', desc: 'Bringing together people from all walks of life for a common cause.' },
              { icon: Target, title: 'Health', desc: 'Promoting physical fitness and healthy lifestyles in our community.' },
              { icon: Award, title: 'Achievement', desc: 'Celebrating personal milestones and collective success.' },
            ].map((item, idx) => (
              <Card key={idx} className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-blue-400" />
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl">Event History</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p className="mb-4">
                Since its inception, the NEMSU Fun Run has grown from a small campus event to a 
                community-wide celebration. Each year, we welcome hundreds of participants who help us 
                raise funds for important causes including:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Student scholarship programs</li>
                <li>Community health initiatives</li>
                <li>Environmental conservation projects</li>
                <li>Support for local schools and educational facilities</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
