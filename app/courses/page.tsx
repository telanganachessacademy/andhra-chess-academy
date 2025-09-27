import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Crown, Target, Trophy, Users, Clock, BookOpen, Star } from "lucide-react";
import Link from "next/link"

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      icon: Crown,
      title: "Beginner Mastery",
      description:
        "Perfect for those just starting their chess journey. Learn the fundamentals from piece movement to basic tactics.",
      price: "Rs 5000",
      originalPrice: "Rs 7000",
      duration: "1 month",
      level: "Beginner",
      students: 1250,
      rating: 4.9,
      features: [
        "Basic rules and chess notation",
        "Opening principles and development",
        "Elementary tactics (pins, forks, skewers)",
        "Basic endgame patterns",
        "Chess etiquette and tournament rules",
        "Practice games with feedback",
      ],
      highlights: ["Most Popular", "Best for Beginners"],
    },
    {
      id: 2,
      icon: Target,
      title: "Intermediate Strategy",
      description: "Develop your positional understanding and tactical awareness to compete at club level.",
      price: "Rs 15000",
      originalPrice: "Rs 20000",
      duration: "3 months",
      level: "Intermediate",
      students: 890,
      rating: 4.8,
      features: [
        "Advanced positional concepts",
        "Complex tactical combinations",
        "Pawn structure analysis",
        "Middlegame planning and strategy",
        "Opening repertoire building",
        "Endgame technique refinement",
      ],
      highlights: ["Club Level", "Strategy Focus"],
    },
    {
      id: 3,
      icon: Trophy,
      title: "Advanced Mastery",
      description: "Master complex strategies and compete at tournament level with advanced techniques.",
      price: "Rs 30000",
      originalPrice: "Rs 4000",
      duration: "6 months",
      level: "Advanced",
      students: 456,
      rating: 4.9,
      features: [
        "Deep strategic understanding",
        "Complex endgame mastery",
        "Advanced opening theory",
        "Tournament preparation",
        "Psychological aspects of chess",
        "Master-level game analysis",
      ],
      highlights: ["Tournament Ready", "Master Level"],
    },
    {
      id: 4,
      icon: Users,
      title: "Junior Champions",
      description: "Specially designed chess program for young minds aged 6-16 years.",
      price: "Rs 5000",
      originalPrice: "Rs 6000",
      duration: "1 month",
      level: "Youth",
      students: 2100,
      rating: 4.9,
      features: [
        "Age-appropriate teaching methods",
        "Fun and engaging lessons",
        "Character building through chess",
        "Youth tournament preparation",
        "Parent progress reports",
        "Small group sessions",
      ],
      highlights: ["Ages 6-16", "Character Building"],
    },
    {
      id: 5,
      icon: BookOpen,
      title: "Opening Mastery",
      description: "Comprehensive study of chess openings with deep theoretical knowledge.",
      price: "Rs 10000",
      originalPrice: "Rs 15000",
      duration: "2 months",
      level: "All Levels",
      students: 678,
      rating: 4.7,
      features: [
        "Complete opening repertoire",
        "Theoretical foundations",
        "Modern opening trends",
        "Preparation techniques",
        "Database usage training",
        "Opening choice psychology",
      ],
      highlights: ["Theory Focus", "Repertoire Building"],
    },
    {
      id: 6,
      icon: Star,
      title: "Endgame Excellence",
      description: "Master the art of endgames with comprehensive study of all major endings.",
      price: "Rs 10000",
      originalPrice: "Rs 15000",
      duration: "2 months",
      level: "Intermediate+",
      students: 534,
      rating: 4.8,
      features: [
        "All major endgame types",
        "Calculation techniques",
        "Practical endgame play",
        "Endgame databases usage",
        "Converting advantages",
        "Defensive techniques",
      ],
      highlights: ["Endgame Focus", "Practical Skills"],
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 chess-pattern">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Chess <span className="text-yellow-400">Courses</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Choose from our comprehensive range of chess courses designed for every skill level. From complete beginners to tournament players, we have the perfect program for you.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <Card key={course.id} className="bg-gray-900 bg-opacity-60 backdrop-blur-sm border border-white/20 hover:bg-gray-800 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-yellow-400/20 rounded-lg">
                        <Icon className="h-6 w-6 text-yellow-400" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-white">{course.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {course.level}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-white/70">{course.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-yellow-400">{course.price}</span>
                        <span className="text-sm text-white/50 line-through">{course.originalPrice}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-white/60 mt-1">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {course.students}
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-white/70 mt-3">{course.description}</CardDescription>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {course.highlights.map((highlight, idx) => (
                      <Badge key={idx} className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-white font-semibold mb-3">What You'll Learn:</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="text-white/80 flex items-start text-sm">
                          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-2 mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Link href="/book-demo">
                    <Button className="flex-1 bg-yellow-400 text-black hover:bg-yellow-500 font-bold uppercase px-6 py-3 rounded-lg shadow-lg">
                      Enroll Now
                    </Button>
                    </Link>
                    <Link href="/book-demo">
                    <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent font-bold uppercase px-6 py-3 rounded-lg shadow-lg">
                      Learn More
                    </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Why Choose Our Courses */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black/20 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Why Choose Our Courses?</h2>
        <p className="text-xl text-white/80 max-w-3xl mx-auto mb-12">
          Experience the difference with our proven teaching methodology.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="mx-auto mb-4 p-3 bg-yellow-400/20 rounded-full w-fit">
              <Users className="h-8 w-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Expert Instructors</h3>
            <p className="text-white/70 max-w-xs mx-auto">
              Learn from FIDE masters and experienced tournament players
            </p>
          </div>
          <div>
            <div className="mx-auto mb-4 p-3 bg-yellow-400/20 rounded-full w-fit">
              <Target className="h-8 w-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Personalized Learning</h3>
            <p className="text-white/70 max-w-xs mx-auto">
              Tailored curriculum based on your skill level and goals
            </p>
          </div>
          <div>
            <div className="mx-auto mb-4 p-3 bg-yellow-400/20 rounded-full w-fit">
              <Trophy className="h-8 w-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Proven Results</h3>
            <p className="text-white/70 max-w-xs mx-auto">
              95% of our students improve their rating within 3 months
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
