import { Card, CardBody } from "@nextui-org/card";
import { Button } from "@nextui-org/button";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MdLightbulb,
  MdDesignServices,
  MdDevices,
  MdSettings,
  MdSync,
  MdWhatsapp,
  MdArrowForward,
  MdCheckCircle,
  MdCloud,
} from "react-icons/md";

import { PageContainer } from "@/components/PageContainer";

export function ServiceSection() {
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

  // Enhanced services data
  const services = [
    {
      icon: MdLightbulb,
      title: "Konsultasi & Perencanaan Digital",
      description:
        "Kami bantu memahami kebutuhan bisnis Anda dan merancang solusi teknologi yang tepat guna.",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
    },
    {
      icon: MdDesignServices,
      title: "UI/UX Design",
      description:
        "Desain antarmuka yang estetis, intuitif, dan fokus pada pengalaman pengguna yang optimal.",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
    {
      icon: MdDevices,
      title: "Web & Mobile App Development",
      description:
        "Pengembangan platform digital yang responsif, scalable, dan terintegrasi untuk berbagai perangkat.",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: MdSettings,
      title: "Sistem ERP & Solusi Kustom",
      description:
        "Bangun sistem internal seperti ERP, POS, dashboard, atau workflow digital yang sesuai kebutuhan spesifik bisnis Anda.",
      color: "text-green-500",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      icon: MdSync,
      title: "Integrasi & Maintenance",
      description:
        "Pastikan solusi tetap berjalan optimal dengan dukungan teknis berkelanjutan dan integrasi antar sistem.",
      color: "text-red-500",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
    {
      icon: MdCloud,
      title: "Cloud Solutions & DevOps",
      description:
        "Implementasi infrastruktur cloud yang aman, scalable, dan cost-effective dengan automated deployment dan monitoring sistem.",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
    },
  ];

  // Service benefits/features
  const serviceFeatures = [
    "Konsultasi gratis untuk analisis kebutuhan",
    "Tim ahli berpengalaman 5+ tahun",
    "Teknologi terkini dan terpercaya",
    "Dukungan maintenance berkelanjutan",
    "Harga kompetitif dengan kualitas premium",
    "Timeline pengerjaan yang jelas dan terukur",
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white via-gray-50 to-white">
      <PageContainer>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-16"
        >
          {/* Header Section */}
          <motion.div className="text-center space-y-6" variants={itemVariants}>
            {/* Badge */}
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full text-primary-600 text-sm font-medium"
              variants={itemVariants}
            >
              <MdSettings className="mr-2" />
              Layanan Kami
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight"
              variants={itemVariants}
            >
              <span className="text-primary">Solusi Digital End-to-End</span>
              <br />
              untuk Brand dan{" "}
              <span className="bg-gradient-to-r from-primary-600 to-blue-500 bg-clip-text text-transparent">
                Organisasi Anda
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
              variants={itemVariants}
            >
              Bitech.id menyediakan layanan lengkap untuk memenuhi kebutuhan
              transformasi digital Anda. Mulai dari riset & desain UI/UX,
              pengembangan website dan aplikasi mobile, hingga sistem ERP dan
              solusi kustom lainnya — kami pastikan setiap langkah terintegrasi
              untuk memberikan hasil yang nyata dan terukur.
            </motion.p>
          </motion.div>

          {/* Services Grid */}
          <motion.div variants={itemVariants}>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="group"
                >
                  <Card
                    className={`h-full border-2 ${service.borderColor} shadow-lg hover:shadow-2xl transition-all duration-300 bg-white group-hover:${service.bgColor}`}
                  >
                    <CardBody className="p-6 lg:p-8">
                      {/* Icon */}
                      <motion.div
                        className={`inline-flex p-4 rounded-2xl ${service.bgColor} mb-6 ${service.color} group-hover:scale-110 transition-transform duration-300`}
                        whileHover={{ rotate: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <service.icon className="text-3xl" />
                      </motion.div>

                      {/* Title */}
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Service Features */}
          <motion.div
            className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-3xl p-8 lg:p-12"
            variants={itemVariants}
          >
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Content */}
              <motion.div variants={itemVariants}>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                  Mengapa Memilih{" "}
                  <span className="text-primary">Bitech.id?</span>
                </h3>
                <div className="grid gap-4">
                  {serviceFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3"
                      variants={itemVariants}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex-shrink-0">
                        <div className="p-1 bg-green-100 rounded-full">
                          <MdCheckCircle className="text-green-500 text-lg" />
                        </div>
                      </div>
                      <span className="text-gray-700 font-medium">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Right Content - CTA */}
              <motion.div
                className="text-center lg:text-left"
                variants={itemVariants}
              >
                <h4 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">
                  Tidak yakin harus mulai dari mana?
                </h4>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Konsultasi gratis dan temukan solusi yang tepat untuk brand
                  Anda. Tim ahli kami siap membantu menganalisis kebutuhan dan
                  merancang strategi digital terbaik.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      as={Link}
                      className="w-full sm:w-auto px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                      color="primary"
                      href="https://wa.me/6285156078801"
                      radius="lg"
                      size="lg"
                      target="_blank"
                      startContent={<MdWhatsapp className="text-xl" />}
                    >
                      Konsultasi Gratis
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      as={Link}
                      className="w-full sm:w-auto px-8 py-3 text-lg font-semibold"
                      variant="bordered"
                      color="primary"
                      href="#contact"
                      radius="lg"
                      size="lg"
                      endContent={<MdArrowForward className="text-xl" />}
                    >
                      Lihat Portfolio
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
