import React from 'react';
import { Target, Heart, Award, ShieldCheck } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Award className="text-primary-400" size={32} />,
      title: "15+ Years Excellence",
      desc: "Delivering world-class dental care with a legacy of trust and precision."
    },
    {
      icon: <ShieldCheck className="text-primary-400" size={32} />,
      title: "Advanced Technology",
      desc: "We use the latest 3D imaging and laser technology for painless procedures."
    },
    {
      icon: <Target className="text-primary-400" size={32} />,
      title: "Patient-First Approach",
      desc: "Your comfort and clear communication are at the heart of our practice."
    },
    {
      icon: <Heart className="text-primary-400" size={32} />,
      title: "Family Friendly",
      desc: "Personalized care for every generation, from kids to seniors."
    }
  ];

  return (
    <section id="about" className="pt-40 pb-32 bg-[#F6F8F9]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary-400/10 rounded-[3rem] blur-2xl group-hover:bg-primary-400/20 transition-all"></div>
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Lab" 
                  className="rounded-3xl shadow-xl w-full h-64 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1593022356769-11f09a79a5e8?auto=format&fit=crop&q=80&w=800" 
                  alt="Dental Tool" 
                  className="rounded-3xl shadow-xl w-full h-48 object-cover translate-x-4"
                />
              </div>
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" 
                  alt="Doctor at Work" 
                  className="rounded-3xl shadow-xl w-full h-80 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
                  alt="Consultation" 
                  className="rounded-3xl shadow-xl w-full h-56 object-cover -translate-x-4"
                />
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-10 -right-6 glass-card p-6 bg-white/95 max-w-[200px] border-primary-100 flex items-center gap-4 animate-bounce-slow">
              <div className="bg-primary-400 text-white p-3 rounded-2xl shadow-lg">
                <Award size={24} />
              </div>
              <div>
                <div className="font-bold text-secondary-500">ISO 9001</div>
                <div className="text-xs text-gray-500 tracking-wide uppercase">Certified Care</div>
              </div>
            </div>
          </div>

          <div className="max-w-xl">
            <div className="inline-block px-4 py-1 bg-primary-50 text-primary-400 font-bold text-sm rounded-full mb-6">
              Who We Are
            </div>
            <h2 className="section-title text-5xl mb-8 leading-tight">
              Crafting Healthy Smiles <br /> with a <span className="text-primary-400">Personal Touch.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              BrightSmile Dental isn't just a clinic; it's a sanctuary for your oral health. We understand that visiting the dentist can be stressful, which is why we've redesigned the entire experience around your comfort and clinical excellence.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {highlights.map((h, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0">{h.icon}</div>
                  <div>
                    <h4 className="font-bold text-secondary-500 mb-2">{h.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
