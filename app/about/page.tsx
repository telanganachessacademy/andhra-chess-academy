import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Crown, Target, Users, Award, Trophy } from "lucide-react";

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Grandmaster Elena Petrov",
      title: "Head Instructor & Founder",
      image: "/placeholder.svg?key=gm1",
      bio: "International Grandmaster with 20+ years of teaching experience. Former World Championship candidate and chess author.",
      achievements: ["FIDE Rating: 2650", "3x National Champion", "Author of 5 chess books"],
    },
    {
      name: "Master David Chen",
      title: "Senior Instructor",
      image: "/placeholder.svg?key=gm2",
      bio: "FIDE Master specializing in youth development and tactical training. Tournament director and chess coach.",
      achievements: ["FIDE Rating: 2450", "Youth Coach of the Year", "500+ students trained"],
    },
    {
      name: "Master Sarah Williams",
      title: "Endgame Specialist",
      image: "/placeholder.svg?key=gm3",
      bio: "International Master with expertise in endgame theory and practical play. Former professional player.",
      achievements: ["FIDE Rating: 2420", "Endgame Theory Expert", "Olympic Team Member"],
    },
    {
      name: "Master Roberto Silva",
      title: "Opening Theory Expert",
      image: "/placeholder.svg?key=gm4",
      bio: "FIDE Master and opening preparation specialist. Database expert and theoretical researcher.",
      achievements: ["FIDE Rating: 2380", "Opening Database Author", "Theory Consultant"],
    },
  ];

  const stats = [
    { icon: Users, number: "5000+", label: "Students Trained" },
    { icon: Award, number: "15", label: "Years Experience" },
    { icon: Trophy, number: "95%", label: "Success Rate" },
    { icon: Crown, number: "50+", label: "Tournament Winners" },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 chess-pattern">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-yellow-400">Us</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Discover the story behind Andhra Chess Academy and meet the expert team dedicated to your chess improvement.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-8">Our Mission</h2>
        <p className="text-lg text-white/80 leading-relaxed mb-8">
          At Andhra Chess Academy, we believe that chess is more than just a game—it's a powerful tool for developing critical thinking, strategic planning, and mental discipline. Our mission is to make high-quality chess education accessible to players of all ages and skill levels, fostering a love for the game while building essential life skills.
        </p>
        <p className="text-lg text-white/80 leading-relaxed">
          Our academy has grown from a small local chess club to an internationally recognized institution. We've trained hunderds of students, from complete beginners to tournament champions, always maintaining our commitment to personalized instruction and proven results.
        </p>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          {stats.map(({ icon: Icon, number, label }, index) => (
            <div key={index}>
              <div className="mx-auto mb-4 p-3 bg-yellow-400/20 rounded-full w-fit">
                <Icon className="h-8 w-8 text-yellow-400" />
              </div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">{number}</div>
              <div className="text-white/80">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Meet Our Expert Team</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Learn from world-class instructors with decades of competitive and teaching experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {teamMembers.map(({ name, title, image, bio, achievements }, index) => (
            <Card key={index} className="bg-black bg-opacity-50 backdrop-blur-sm border border-white/10">
              <CardContent className="p-6 flex gap-6">
                <img src={image} alt={name} className="w-24 h-24 rounded-full object-cover flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">{name}</h3>
                  <p className="text-yellow-400 mb-3">{title}</p>
                  <p className="text-white/80 text-sm mb-4">{bio}</p>
                  <ul className="space-y-1 text-white/60 text-xs">
                    {achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-yellow-400 rounded-full inline-block" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black/20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Our Values</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">The principles that guide everything we do</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="mx-auto mb-4 p-3 bg-yellow-400/20 rounded-full w-fit">
              <Target className="h-8 w-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Excellence</h3>
            <p className="text-white/70 px-4 max-w-md mx-auto">
              We strive for the highest standards in chess education, continuously improving our methods and materials.
            </p>
          </div>
          <div>
            <div className="mx-auto mb-4 p-3 bg-yellow-400/20 rounded-full w-fit">
              <Users className="h-8 w-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Community</h3>
            <p className="text-white/70 px-4 max-w-md mx-auto">
              We foster a supportive learning environment where students encourage and learn from each other.
            </p>
          </div>
          <div>
            <div className="mx-auto mb-4 p-3 bg-yellow-400/20 rounded-full w-fit">
              <Crown className="h-8 w-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Growth</h3>
            <p className="text-white/70 px-4 max-w-md mx-auto">
              We believe in the potential of every student and provide the tools and support needed for continuous improvement.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
