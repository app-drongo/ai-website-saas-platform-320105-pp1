'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, BarChart3, Users, Clock, Smartphone } from 'lucide-react';

const DEFAULT_FEATURES = {
  title: 'Powerful Features That Transform Your Workflow',
  subtitle:
    'Everything you need to streamline operations, scale efficiently, and accelerate growth in one intuitive platform.',
  features: [
    {
      icon: 'Zap',
      title: 'Lightning-Fast Performance',
      description:
        'Experience blazing-fast load times and real-time updates that keep your team moving at the speed of business.',
      badge: 'Performance',
    },
    {
      icon: 'Shield',
      title: 'Enterprise-Grade Security',
      description:
        'Bank-level encryption and compliance standards ensure your data stays protected while you focus on growth.',
      badge: 'Security',
    },
    {
      icon: 'BarChart3',
      title: 'Smart Analytics Dashboard',
      description:
        'Transform raw data into actionable insights with intelligent reporting that reveals opportunities for optimization.',
      badge: 'Analytics',
    },
    {
      icon: 'Users',
      title: 'Seamless Team Collaboration',
      description:
        'Connect your entire organization with tools designed for efficient communication and project coordination.',
      badge: 'Collaboration',
    },
    {
      icon: 'Clock',
      title: 'Automated Workflows',
      description:
        'Eliminate repetitive tasks with smart automation that adapts to your processes and scales with your business.',
      badge: 'Automation',
    },
    {
      icon: 'Smartphone',
      title: 'Mobile-First Design',
      description:
        'Access your workspace anywhere with a responsive interface optimized for productivity on any device.',
      badge: 'Mobile',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Zap,
  Shield,
  BarChart3,
  Users,
  Clock,
  Smartphone,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
              >
                <CardContent className="p-8">
                  {/* Icon and Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted/50 text-muted-foreground rounded-lg p-8 max-w-2xl mx-auto">
            <p className="text-lg font-medium mb-2">Ready to transform your workflow?</p>
            <p className="text-sm">
              Join thousands of teams already using our platform to work smarter and scale faster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
