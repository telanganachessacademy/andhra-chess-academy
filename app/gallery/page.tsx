import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function GalleryPage() {
  const galleryItems = [
    {
      id: 1,
      image: "/6th MBGS.jpeg",
      title: "Regular Tournament Participation",
      category: "Tournament",
      description: "Our junior students competing at the various level",
    },
    {
      id: 2,
      image: "/gallery-2.jpg",
      title: "Players Simultaneous Exhibition",
      category: "Event",
      description: "Coaches playing Games simultaneously",
    },
    {
      id: 3,
      image: "/gallery-3.jpg",
      title: "Advanced Strategy Workshop",
      category: "Class",
      description: "Students analyzing complex middlegame positions",
    },
    {
      id: 4,
      image: "/gallery-4.jpg",
      title: "Our Director and Best Coach",
      category: "Community",
      description: "Our academy has acheived a lot under the guidance of sir.",
    },
    {
      id: 5,
      image: "/placeholder.svg?key=gallery5",
      title: "Chess in the Park Community Event",
      category: "Community",
      description: "Free chess lessons for the local community",
    },
    {
      id: 6,
      image: "/placeholder.svg?key=gallery6",
      title: "Student Achievement Ceremony",
      category: "Achievement",
      description: "Celebrating our students' tournament victories",
    },
    {
      id: 7,
      image: "/placeholder.svg?key=gallery7",
      title: "International Master Class",
      category: "Class",
      description: "Special session with visiting International Master",
    },
    {
      id: 8,
      image: "/placeholder.svg?key=gallery8",
      title: "Junior Chess Camp 2024",
      category: "Camp",
      description: "Summer intensive program for young players",
    },
    {
      id: 9,
      image: "/placeholder.svg?key=gallery9",
      title: "Academy vs University Match",
      category: "Match",
      description: "Friendly competition with local university team",
    },
    {
      id: 10,
      image: "/placeholder.svg?key=gallery10",
      title: "Endgame Study Session",
      category: "Class",
      description: "Deep dive into complex endgame positions",
    },
    {
      id: 11,
      image: "/placeholder.svg?key=gallery11",
      title: "State Championship Qualifiers",
      category: "Tournament",
      description: "Students competing for state championship spots",
    },
    {
      id: 12,
      image: "/placeholder.svg?key=gallery12",
      title: "Chess and Education Seminar",
      category: "Seminar",
      description: "Exploring chess benefits for academic development",
    },
      {
      id: 13,
      image: "/placeholder.svg?key=gallery12",
      title: "Chess and Education Seminar",
      category: "Seminar",
      description: "Exploring chess benefits for academic development",
    },
  ];

  const categories = ["All", "Tournament", "Class", "Event", "Community", "Achievement", "Camp", "Match", "Seminar"];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 chess-pattern">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-yellow-400">Gallery</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Explore moments from our chess academy — tournaments, classes, achievements, and community events that showcase our vibrant chess community.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={category === "All" ? "default" : "secondary"}
              className={`cursor-pointer px-4 py-2 ${
                category === "All" ? "bg-yellow-400 text-black" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {category}
            </Badge>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map(({ id, image, title, category, description }) => (
            <Card
              key={id}
              className="bg-black bg-opacity-60 backdrop-blur-sm border border-white/10 overflow-hidden hover:bg-black/80 transition duration-300 group"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge className="bg-yellow-400/20 text-yellow-400 border border-yellow-400/30 text-xs">{category}</Badge>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                  {title}
                </h3>
                <p className="text-white/70 text-sm">{description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Join Our Chess Community</h2>
          <p className="text-xl text-white/80 mb-8">
            Be part of these memorable moments. Start your chess journey with us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-400 text-black hover:bg-yellow-500 px-8 py-3 rounded-lg font-semibold transition-colors">
              Enroll in a Course
            </button>
            <button className="border border-white/30 text-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold transition-colors">
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
