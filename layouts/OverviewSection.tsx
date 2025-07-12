import Image from "next/image";
import { Card, CardBody } from "@nextui-org/card";
import { Divider } from "@nextui-org/divider";
import { motion } from "framer-motion";
import {
  MdCheckCircle,
  MdSearch,
  MdHandshake,
  MdRocket,
  MdLightbulb,
  MdTrendingUp,
  MdBusiness,
  MdGroups,
  MdSecurity,
} from "react-icons/md";

import { ASSETS } from "@/constants/assets";
import { dataListOverview } from "@/constants/data-constants";
import { PageContainer } from "@/components/PageContainer";

export function OverviewSection() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Enhanced values data with icons
  const coreValues = [
    {
      icon: MdSearch,
      title: "Fokus pada kebutuhan bisnis",
      description:
        "Kami memahami setiap detail kebutuhan bisnis Anda untuk memberikan solusi yang tepat sasaran",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: MdHandshake,
      title: "Kolaborasi intensif & transparan",
      description:
        "Bekerja sama secara terbuka dengan komunikasi yang jelas di setiap tahap pengembangan",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: MdRocket,
      title: "Solusi yang scalable & siap berkembang",
      description:
        "Teknologi yang dapat tumbuh bersama bisnis Anda tanpa batasan",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: MdLightbulb,
      title: "Inovasi yang relevan, bukan gimmick",
      description:
        "Menghadirkan inovasi teknologi yang benar-benar memberikan nilai tambah untuk bisnis",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      icon: MdTrendingUp,
      title: "Komitmen pada hasil, bukan hanya pengiriman",
      description:
        "Fokus pada pencapaian tujuan bisnis, bukan sekadar menyelesaikan proyek",
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      icon: MdSecurity,
      title: "Keamanan & kualitas terjamin",
      description:
        "Mengutamakan standar keamanan tinggi dan kualitas code yang maintainable untuk jangka panjang",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50">
      <PageContainer>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-16"
        >
          {/* Main About Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div className="space-y-8" variants={itemVariants}>
              {/* Section Badge */}
              <motion.div
                className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full text-primary-600 text-sm font-medium"
                variants={itemVariants}
              >
                <MdBusiness className="mr-2" />
                Tentang Kami
              </motion.div>

              {/* Main Heading */}
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight mb-4">
                  <span className="text-primary">Lebih dari Sekadar</span>
                  <br />
                  Software House
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                  Bitech.id adalah software house berbasis di Indonesia yang
                  berdedikasi untuk membantu brand, bisnis, dan organisasi
                  membangun transformasi digital yang nyata.
                </p>
              </motion.div>

              {/* Philosophy Cards */}
              <motion.div className="space-y-4" variants={itemVariants}>
                <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <CardBody className="p-6">
                    <p className="text-gray-700 leading-relaxed">
                      Kami percaya bahwa{" "}
                      <strong className="text-primary">
                        teknologi bukan hanya sekadar alat
                      </strong>
                      , tapi strategi penting dalam menghadapi era modern. Kami
                      tidak hanya membuat software, kami menciptakan solusi
                      digital yang relevan, scalable, dan berdampak.
                    </p>
                  </CardBody>
                </Card>

                <Card className="border-0 shadow-md  transition-shadow duration-300 bg-gradient-to-r from-primary-50 to-blue-50">
                  <CardBody className="p-6">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-primary-100 rounded-lg">
                        <MdGroups className="text-xl text-primary" />
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        <strong className="text-primary">
                          Kami hadir sebagai mitra, bukan vendor.
                        </strong>{" "}
                        Kami memahami visi Anda, berkolaborasi dalam prosesnya,
                        dan bersama-sama membangun solusi yang bisa membawa
                        bisnis Anda ke level selanjutnya.
                      </p>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </motion.div>

            {/* Right Image */}
            <motion.div className="relative" variants={itemVariants}>
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Decorative background */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary-100 to-blue-100 rounded-3xl opacity-30 blur-xl"></div>

                <Image
                  alt="software development team"
                  className="w-full relative z-10 rounded-2xl "
                  height={500}
                  src={ASSETS.OVERVIEW_IMAGE}
                  width={500}
                  priority
                />
              </motion.div>
            </motion.div>
          </div>

          <Divider className="my-8" />

          {/* Values Section */}
          <motion.div variants={itemVariants}>
            <motion.div className="text-center mb-12" variants={itemVariants}>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Nilai yang <span className="text-primary">Kami Bawa</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Komitmen kami dalam memberikan solusi digital terbaik untuk
                setiap klien
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreValues.map((value, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                    <CardBody className="p-6">
                      <motion.div
                        className={`inline-flex p-3 rounded-2xl ${value.bgColor} mb-4 ${value.color}`}
                        whileHover={{ rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <value.icon className="text-2xl" />
                      </motion.div>
                      <h4 className="text-lg font-bold text-gray-900 mb-3">
                        {value.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {value.description}
                      </p>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Legacy Content Integration */}
          <motion.div variants={itemVariants}>
            <motion.div className="text-center mb-8" variants={itemVariants}>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Mengapa Memilih <span className="text-primary">Bitech.id?</span>
              </h3>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {dataListOverview.map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
                >
                  <div className="flex-shrink-0">
                    <div className="p-2 bg-green-50 rounded-lg">
                      <MdCheckCircle className="text-green-500 text-xl" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {item[0]}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item[1]}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
