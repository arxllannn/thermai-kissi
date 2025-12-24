const OurStory = () => {
  return (
    <section id="story" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Story
            </h2>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="bg-card p-8 md:p-12 rounded-lg shadow-soft border border-border">
              <p className="text-lg text-foreground leading-relaxed mb-6">
                Thermai Kissi was founded with a simple mission: to bring the authentic Russian bathhouse 
                experience to the heart of New York City. For centuries, the banya has been a cornerstone 
                of Russian culture—a place not just for cleansing the body, but for nurturing the soul 
                and strengthening community bonds.
              </p>
              
              <p className="text-lg text-foreground leading-relaxed mb-6">
                Our founders, drawing from generations of banya tradition, created a space that honors 
                these time-tested rituals while making them accessible to everyone. From the moment you 
                step through our doors, you're transported to a world where ancient wellness practices 
                meet modern comfort.
              </p>
              
              <p className="text-lg text-foreground leading-relaxed">
                Whether you're seeking relaxation, detoxification, or simply a unique cultural experience, 
                Thermai Kissi welcomes you to discover the transformative power of traditional Russian 
                steam bathing. Join us, and become part of our growing community dedicated to wellness, 
                authenticity, and the art of taking time for yourself.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
