import { motion } from 'framer-motion'

const values = [
  { emoji: '🌿', title: 'Sustainably Made', desc: 'We source eco-friendly fabrics and partner with ethical manufacturers to reduce our environmental footprint.' },
  { emoji: '✨', title: 'Premium Quality', desc: 'Each piece is crafted with premium materials and undergoes rigorous quality checks before reaching you.' },
  { emoji: '💜', title: 'Inclusive Sizing', desc: 'Fashion is for everyone. Our pieces range from XS to XXL with flattering cuts for all body types.' },
  { emoji: '🎨', title: 'Original Design', desc: 'Our in-house team creates every design from scratch, inspired by global trends and Indian sensibility.' },
]

const team = [
  { name: 'Payal More', role: 'Frontend Developer', image: '/team/Payal.jpeg' },
  { name: 'Gaargee Sankhe', role: 'Backend Developer', image: '/team/Gaargee.jpeg' },
  { name: 'Shreya Shinde', role: 'UI/UX Designer', image: '/team/Shreya.jpeg' },
  { name: 'Samiksha Satarkar', role: 'Project Manager', image: '/team/Samiksha.jpeg' },
]

export default function About() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
            alt="About FitVerse"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-blush text-xs tracking-[0.3em] uppercase font-sans"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-serif text-5xl lg:text-6xl text-white mt-4 leading-tight"
          >
            Fashion That
            <br />
            <em className="text-blush not-italic">Fits Your World</em>
          </motion.h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-serif text-2xl lg:text-3xl text-gray-800 leading-relaxed mb-6">
              "We believe that the right outfit can transform not just how you look, but how you feel — confident, beautiful, and unstoppably you."
            </p>
            <p className="text-gray-500 font-sans font-light leading-relaxed mb-4">
              FitVerse was founded in 2019 by Rhea Malhotra, a former fashion stylist who noticed a gap in the market — premium quality women's wear that was both affordable and genuinely stylish. What started as a small studio in Bandra has grown into a brand loved by over 50,000 women across India.
            </p>
            <p className="text-gray-500 font-sans font-light leading-relaxed">
              Every collection is designed with intention. We study global trends, listen to our community, and create pieces that balance aspiration with wearability. From daily casuals to party showstoppers, FitVerse has a piece for every chapter of your life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">What We Stand For</span>
            <h2 className="font-serif text-4xl mt-3 text-gray-900">Our Values</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cream rounded-2xl p-6 hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-3xl mb-4">{v.emoji}</div>
                <h3 className="font-serif text-lg text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 font-sans font-light leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-brown text-xs tracking-[0.3em] uppercase font-sans">The People</span>
            <h2 className="font-serif text-4xl mt-3 text-gray-900">Meet the Team</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-36 h-36 rounded-full overflow-hidden mx-auto mb-4 border-4 border-white shadow-md">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl text-gray-900">{member.name}</h3>
                <p className="text-sm text-brown font-sans mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brown text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-4xl text-white mb-4">Join Our Community</h2>
          <p className="text-white/60 font-sans mb-8">Follow us on Instagram @fitverse for daily style inspiration</p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-white text-brown hover:bg-blush px-8 py-3 rounded-full font-sans font-medium text-sm transition-colors"
          >
            Follow @FitVerse →
          </a>
        </motion.div>
      </section>
    </div>
  )
}
