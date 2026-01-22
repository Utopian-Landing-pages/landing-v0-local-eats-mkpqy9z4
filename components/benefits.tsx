import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, Heart, Clock, Users } from 'lucide-react'

const benefits = [
  {
    icon: DollarSign,
    title: 'Lower Fees',
    description: 'Save up to 30% on delivery fees compared to national chains. More money stays in your pocket.',
  },
  {
    icon: Heart,
    title: 'Support Local',
    description: 'Every order directly supports your local restaurants and keeps money in your community.',
  },
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Local drivers who know your neighborhood mean faster, more reliable delivery times.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'Built by locals, for locals. We prioritize community connections over corporate profits.',
  },
]

export default function Benefits() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Enjoy Delicious Local Food{' '}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Without Breaking the Bank
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Discover a new way to support local restaurants and enjoy your favorite meals without excessive delivery fees.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index} className="border-border/50 bg-card transition-all hover:shadow-lg hover:shadow-primary/5">
                <CardHeader>
                  <div className="mb-2 inline-flex rounded-lg bg-primary/10 p-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">{benefit.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          <div className="text-center">
            <div className="mb-2 text-4xl font-bold text-primary md:text-5xl">30%</div>
            <div className="text-sm font-medium text-muted-foreground md:text-base">Lower Fees</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-4xl font-bold text-accent md:text-5xl">100+</div>
            <div className="text-sm font-medium text-muted-foreground md:text-base">Local Restaurants</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-4xl font-bold text-secondary md:text-5xl">15min</div>
            <div className="text-sm font-medium text-muted-foreground md:text-base">Average Delivery</div>
          </div>
        </div>
      </div>
    </section>
  )
}
