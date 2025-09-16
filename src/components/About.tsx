import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle } from 'lucide-react';

const achievements = [
  'Over 10 years of experience in mobile retail',
  'Partnerships with all major smartphone brands',
  'Award-winning customer service team',
  'Nationwide service and repair network'
];

export function AboutSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="text-sm">About PhoneStore</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Your Trusted Mobile Technology Partner
              </h2>
              <p className="text-lg text-muted-foreground">
                Since 2013, PhoneStore has been at the forefront of mobile technology retail, 
                helping customers find the perfect smartphone for their needs. We believe 
                technology should enhance your life, not complicate it.
              </p>
            </div>
            
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-muted-foreground">{achievement}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg">Learn Our Story</Button>
              <Button variant="outline" size="lg">Contact Us</Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=400&fit=crop"
                  alt="Phone Display 1"
                  className="rounded-lg shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300&h=300&fit=crop"
                  alt="Phone Display 2"
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=300&h=300&fit=crop"
                  alt="Phone Display 3"
                  className="rounded-lg shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=400&fit=crop"
                  alt="Phone Display 4"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}