import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlayCircle, Code, FileText, Star, Clock, Sparkles } from "lucide-react"

export default function HTMLLearningPage() {
  const lessons = [
    {
      title: "Cashirka 1aad - Environment Setup",
      description: "Barashada sida loo diyaariyo environment-ka HTML-ka",
      videoId: "HSpbti-TIzc",
      duration: "15 daqiiqo",
      level: "Bilow",
      notes: [
        "Sida loo install gareyo Visual Studio Code",
        "Browser-ka ugu fiican HTML-ka",
        "Extensions muhiimka ah ee VS Code",
        "Sida loo sameeyo folder-ka mashruucaaga",
      ],
    },
    {
      title: "Cashirka 2aad - Tags vs Elements",
      description: "Fahamka farqiga u dhexeeya HTML tags iyo elements",
      videoId: "J5iEv_yc9EQ",
      duration: "20 daqiiqo",
      level: "Bilow",
      notes: [
        "Maxaa ka farqi ah tag iyo element",
        "Opening iyo closing tags",
        "Self-closing tags sida <img> iyo <br>",
        "Attributes iyo sida loo isticmaalo",
      ],
    },
    {
      title: "Cashirka 3aad - Practice",
      description: "Ku celcelin waxaad baratay oo samee mashruuc yar",
      videoId: "HSpbti-TIzc",
      duration: "25 daqiiqo",
      level: "Dhexdhexaad",
      notes: [
        "Samee HTML file-ka koowaad",
        "Isticmaal h1, h2, p, iyo img tags",
        "Ku dar links iyo lists",
        "Test gareyo browser-ka gudihiisa",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="relative overflow-hidden bg-gradient-to-r from-[#112a37] via-[#112a37]/90 to-[#01babc]">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-4 h-4 bg-white rounded-full"></div>
          <div className="absolute top-20 right-20 w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute bottom-20 left-20 w-3 h-3 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white rounded-full"></div>
        </div>
        <div className="container mx-auto px-4 py-12 relative">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4 float-animation">
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Code className="h-12 w-12 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">Barashada HTML</h1>
            </div>
            <p className="text-xl text-white/90 mb-6">Cashirrada Video-ga ah ee HTML-ka</p>
          </div>
        </div>
      </header>

      <section id="lessons" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="h-6 w-6 text-accent" />
              <h3 className="text-3xl font-bold">Cashirrada Barashada</h3>
              <Sparkles className="h-6 w-6 text-accent" />
            </div>
            <p className="text-lg text-muted-foreground">Bilow safarkaaga HTML-ka cashirradaan qurux badan</p>
          </div>

          <div className="space-y-8">
            {lessons.map((lesson, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 border-2 hover:border-primary/50 bg-card/80 backdrop-blur-sm overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="p-8 relative">
                  <CardHeader className="px-0 pt-0 pb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <span className="text-xl font-bold text-primary">{index + 1}</span>
                        </div>
                        <Badge variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                          {lesson.level}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium">{lesson.duration}</span>
                      </div>
                    </div>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors duration-300">
                      {lesson.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground text-lg">{lesson.description}</CardDescription>
                  </CardHeader>

                  {/* Video Section - Full Width with enhanced styling */}
                  <div className="aspect-video bg-muted rounded-xl mb-8 relative overflow-hidden group-hover:shadow-lg transition-shadow duration-300">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
                    <iframe
                      src={`https://www.youtube.com/embed/${lesson.videoId}`}
                      title={lesson.title}
                      className="w-full h-full rounded-xl"
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                    />
                    <div className="absolute top-4 right-4 z-20">
                      <Badge className="bg-black/50 text-white border-0">
                        <PlayCircle className="h-3 w-3 mr-1" />
                        Video
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg transition-all duration-300 py-6 text-lg font-semibold">
                      <PlayCircle className="mr-3 h-6 w-6" />
                      Daawo Cashirka
                    </Button>

                    {/* Enhanced Notes Section */}
                    <div className="bg-gradient-to-br from-muted/50 to-card/50 rounded-xl p-6 border border-border/50">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <h4 className="text-xl font-semibold">Qoraalada Muhiimka ah</h4>
                      </div>

                      <div className="grid gap-4 mb-6">
                        {lesson.notes.map((note, noteIndex) => (
                          <div
                            key={noteIndex}
                            className="flex items-start gap-4 p-3 bg-background/50 rounded-lg hover:bg-background/80 transition-colors"
                          >
                            <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-bold text-accent-foreground">{noteIndex + 1}</span>
                            </div>
                            <span className="text-foreground font-medium">{note}</span>
                          </div>
                        ))}
                      </div>

                      <div className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20">
                        <div className="flex items-center gap-2 mb-3">
                          <Star className="h-5 w-5 text-accent fill-current" />
                          <h5 className="font-semibold text-primary">Talo Muhiim ah:</h5>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {index === 0 &&
                            "Hubso inaad haysato computer-ka oo diyaar ah ka hor intaadan bilaabin. Samee folder gaar ah mashruucaaga."}
                          {index === 1 &&
                            "Ku celceli tusaalayaasha si aad si fiican u fahanto. Qor code-ka adigoo daawanaya video-ga."}
                          {index === 2 &&
                            "Samee mashruuc yar si aad u hubiso waxaad baratay. Isku day inaad sameyso website yar."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Challenge Section */}
      <section id="challenges" className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Challenge Ku Celin</h3>
            <p className="text-muted-foreground text-lg">Ku celceli waxaad baratay challenges-kan interactive-ka ah</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  HTML Tags Challenge
                </CardTitle>
                <CardDescription>Samee h1 iyo paragraph tags-yo, muuji labada code-ka iyo output-ka</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* H1 Example */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">H1 Tag Code:</h4>
                    <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                      <code className="text-primary">{"<h1>"}</code>
                      <span className="text-foreground">Magacayga waa Ahmed</span>
                      <code className="text-primary">{"</h1>"}</code>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">Output:</h4>
                    <div className="bg-background border border-border p-4 rounded-lg">
                      <h1 className="text-2xl font-bold">Magacayga waa Ahmed</h1>
                    </div>
                  </div>
                </div>

                {/* Paragraph Example */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">Paragraph Tag Code:</h4>
                    <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                      <code className="text-primary">{"<p>"}</code>
                      <span className="text-foreground">Waxaan ahay arday baraya HTML programming language-ka</span>
                      <code className="text-primary">{"</p>"}</code>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">Output:</h4>
                    <div className="bg-background border border-border p-4 rounded-lg">
                      <p className="text-base">Waxaan ahay arday baraya HTML programming language-ka</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Samee Challenge Kale
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Code className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">Barashada HTML</span>
          </div>
          <p className="text-muted-foreground mb-4">Meesha ugu fiican ee laga barto HTML si fudud oo degdeg ah</p>
          <p className="text-sm text-muted-foreground">
            &copy; 2025 Barashada HTML. Dhammaan xuquuqda way dhowran yihiin.
          </p>
        </div>
      </footer>
    </div>
  )
}
