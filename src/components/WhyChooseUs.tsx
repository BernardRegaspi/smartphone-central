import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Truck, HeadphonesIcon, Award, Zap, Users } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Authentic Products',
    description: 'All our phones are 100% genuine with official warranties from manufacturers.'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Free shipping on orders over $500. Get your phone delivered within 24-48 hours.'
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Our expert team is always ready to help you with any questions or issues.'
  },
  {
    icon: Award,
    title: 'Best Prices',
    description: 'Competitive pricing with regular deals and discounts on top brands.'
  },
  {
    icon: Zap,
    title: 'Latest Technology',
    description: 'Stay ahead with the newest releases and cutting-edge smartphone technology.'
  },
  {
    icon: Users,
    title: 'Trusted by Thousands',
    description: 'Join over 50,000 satisfied customers who trust us for their mobile needs.'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Why Choose PhoneStore?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're committed to providing the best smartphone shopping experience 
            with unmatched service and quality.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}